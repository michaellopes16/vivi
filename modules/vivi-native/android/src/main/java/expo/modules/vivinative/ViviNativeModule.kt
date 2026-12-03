package expo.modules.vivinative

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import android.app.*
import android.content.*
import android.content.pm.PackageManager
import android.graphics.BitmapFactory
import android.os.Build
import org.json.JSONObject
import org.json.JSONArray
import java.text.SimpleDateFormat
import java.util.*

class ViviNativeModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ViviNative")
    Function("adEnvironment") {
      val result=JSONObject().put("android",Build.VERSION.RELEASE).put("sdk",Build.VERSION.SDK_INT)
      if(Build.VERSION.SDK_INT>=26)try{val web=android.webkit.WebView.getCurrentWebViewPackage();result.put("webview",web?.packageName ?: "indisponivel");result.put("webviewVersion",web?.versionName ?: "indisponivel")}catch(_:Exception){result.put("webview","erro ao consultar")}
      result.toString()
    }
    Function("ensureSoundChannels") { appContext.reactContext?.let { ViviSoundChannels.ensure(it) }; null }
    Function("playCelebrationSound") { appContext.reactContext?.let { ViviSoundChannels.playCelebration(it) }; null }
    OnActivityEntersForeground { ViviReminder.activityPresent = true }
    OnActivityDestroys {
      ViviReminder.activityPresent = false
    }
    Function("setPhotoFlow") { active: Boolean ->
      appContext.reactContext?.getSharedPreferences("vivi-notifications",0)?.edit()?.putBoolean("externalPhoto",active)?.apply()
      null
    }
    Function("pendingEvents") { appContext.reactContext?.getSharedPreferences("vivi-notifications",0)?.getString("pendingEvents","[]") ?: "[]" }
    Function("ackEvents") { ids: String ->
      val prefs=appContext.reactContext?.getSharedPreferences("vivi-notifications",0)
      val accepted=JSONArray(ids);val old=JSONArray(prefs?.getString("pendingEvents","[]") ?: "[]");val keep=JSONArray()
      for(i in 0 until old.length()){val e=old.getJSONObject(i);if(!(0 until accepted.length()).any {accepted.optString(it)==e.optString("id")})keep.put(e)}
      prefs?.edit()?.putString("pendingEvents",keep.toString())?.apply();null
    }
    Function("sync") { json: String ->
      val context = appContext.reactContext ?: return@Function null
      val prefs=context.getSharedPreferences("vivi-notifications",0)
      val previous=prefs.getString("snapshot",null)
      if(previous!=null && JSONObject(previous).optString("uid")!=JSONObject(json).optString("uid")) {
        prefs.edit().clear().apply()
        (context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).cancelAll()
      }
      prefs.edit().putString("snapshot",json).apply()
      ViviReminder.refresh(context)
      null
    }
    Function("clear") {
      val context = appContext.reactContext ?: return@Function null
      context.getSharedPreferences("vivi-notifications",0).edit().clear().apply()
      (context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).cancelAll()
      (context.getSystemService(Context.ALARM_SERVICE) as AlarmManager).cancel(ViviReminder.alarm(context))
      ViviReminder.changeIcon(context,"Happy")
      null
    }
  }
}
class ViviReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context,intent: Intent) {
    if(intent.action=="vivi.close") {
      val prefs=context.getSharedPreferences("vivi-notifications",0)
      prefs.edit().putString("dismissed",intent.getStringExtra("key")).apply()
      (context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).cancel(7301)
    } else if(intent.action=="vivi.check") {
      val prefs=context.getSharedPreferences("vivi-notifications",0)
      val raw=prefs.getString("snapshot",null) ?: return
      try {val state=JSONObject(raw);val date=intent.getStringExtra("date");val taskId=intent.getStringExtra("taskId")
        val zone=TimeZone.getTimeZone(state.getJSONObject("preferences").optString("timezone","America/Sao_Paulo"));val format=SimpleDateFormat("yyyy-MM-dd",Locale.US);format.timeZone=zone
        if(date!=format.format(Date()))return
        if(date!=state.optString("date")){
          val oldTasks=state.getJSONArray("tasks")
          for(i in 0 until oldTasks.length())oldTasks.getJSONObject(i).put("count",0)
          state.put("date",date);state.put("done",false)
        }
        if(state.optBoolean("done"))return
        val tasks=state.getJSONArray("tasks");val events=JSONArray(prefs.getString("pendingEvents","[]"))
        for(i in 0 until tasks.length()){val task=tasks.getJSONObject(i);if(ViviReminder.scheduled(task,Calendar.getInstance(zone).get(Calendar.DAY_OF_WEEK)-1)&&task.optString("id")==taskId&&task.optInt("count")<task.optInt("goal")){val count=task.optInt("count")+1;task.put("count",count);events.put(JSONObject().put("id",UUID.randomUUID().toString()).put("uid",state.optString("uid")).put("date",date).put("taskId",taskId).put("targetCount",count))}}
        val dueTasks=(0 until tasks.length()).map {tasks.getJSONObject(it)}.filter {ViviReminder.scheduled(it,Calendar.getInstance(zone).get(Calendar.DAY_OF_WEEK)-1)}
        state.put("done",dueTasks.isNotEmpty()&&dueTasks.all {it.optInt("count")>=it.optInt("goal")})
        prefs.edit().putString("snapshot",state.toString()).putString("pendingEvents",events.toString()).apply();ViviReminder.refresh(context)
      }catch(_:Exception){}
    } else ViviReminder.refresh(context)
  }
}
class ViviBootReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context,intent: Intent) { ViviReminder.refresh(context) }
}
object ViviReminder {
  fun scheduled(task: JSONObject, day: Int): Boolean {
    val days=task.optJSONArray("weekdays") ?: return true
    return (0 until days.length()).any {days.optInt(it,-1)==day}
  }
  @Volatile var activityPresent = true
  fun alarm(context: Context): PendingIntent = PendingIntent.getBroadcast(context,7300,Intent(context,ViviReceiver::class.java).setAction("vivi.refresh"),PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
  fun changeIcon(context: Context,mood: String) {
    // Disabling the active launcher alias can close the current task on OEM launchers.
    if (activityPresent || context.getSharedPreferences("vivi-notifications",0).getBoolean("externalPhoto",false)) return
    val pm=context.packageManager
    val names=listOf("Happy","Worried","Angry","Satisfied")
    val chosen=ComponentName(context.packageName,"${context.packageName}.Vivi$mood")
    if(pm.getComponentEnabledSetting(chosen)!=PackageManager.COMPONENT_ENABLED_STATE_ENABLED) {
      pm.setComponentEnabledSetting(chosen,PackageManager.COMPONENT_ENABLED_STATE_ENABLED,PackageManager.DONT_KILL_APP)
      names.filter {it!=mood}.forEach {pm.setComponentEnabledSetting(ComponentName(context.packageName,"${context.packageName}.Vivi$it"),PackageManager.COMPONENT_ENABLED_STATE_DISABLED,PackageManager.DONT_KILL_APP)}
    }
  }
  fun refresh(context: Context) {
    try {
      val prefs=context.getSharedPreferences("vivi-notifications",0)
      val raw=prefs.getString("snapshot",null) ?: return
      val state=JSONObject(raw);val options=state.getJSONObject("preferences")
      val zone=TimeZone.getTimeZone(options.optString("timezone","America/Sao_Paulo"))
      val now=Calendar.getInstance(zone)
      val format=SimpleDateFormat("yyyy-MM-dd",Locale.US);format.timeZone=zone
      val today=format.format(now.time);val sameDay=today==state.getString("date")
      val done=sameDay&&state.optBoolean("done")
      val tasks=state.getJSONArray("tasks")
      val pending=(0 until tasks.length()).map {tasks.getJSONObject(it)}.filter {scheduled(it,now.get(Calendar.DAY_OF_WEEK)-1)&&!done&&(!sameDay||it.optInt("count")<it.optInt("goal"))}.sortedBy {it.getString("time")}
      val next=pending.firstOrNull();val minutes=now.get(Calendar.HOUR_OF_DAY)*60+now.get(Calendar.MINUTE)
      val due=next?.getString("time")?.split(":")?.let {it[0].toInt()*60+it[1].toInt()} ?: 1440
      val mood=if(done) "Satisfied" else if(next!=null&&minutes-due>=120) "Angry" else if(next!=null&&minutes-due>=30) "Worried" else "Happy"
      changeIcon(context,if(options.optBoolean("dynamicIcon",true))mood else "Happy")
      val manager=context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
      if(Build.VERSION.SDK_INT>=26) {
        ViviSoundChannels.ensure(context)
        manager.createNotificationChannel(NotificationChannel("vivi-next","Próxima atividade",NotificationManager.IMPORTANCE_LOW))
        
      }
      val canNotify=Build.VERSION.SDK_INT<33||context.checkSelfPermission("android.permission.POST_NOTIFICATIONS")==PackageManager.PERMISSION_GRANTED
      val key=state.getString("uid")+"/"+today
      val launch=context.packageManager.getLaunchIntentForPackage(context.packageName)
      val open=if(launch!=null)PendingIntent.getActivity(context,7302,launch,PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE) else null
      val icon=context.resources.getIdentifier("vivi_"+mood.lowercase(Locale.US),"drawable",context.packageName)
      fun builder(channel:String): Notification.Builder {
        val b=if(Build.VERSION.SDK_INT>=26)Notification.Builder(context,channel) else Notification.Builder(context)
        val small=context.resources.getIdentifier("vivi_notification","drawable",context.packageName)
        if(Build.VERSION.SDK_INT<26&&channel=="vivi-alerts-sound-v1")b.setSound(android.net.Uri.parse("android.resource://${context.packageName}/raw/vivi_boa_hora"))
        b.setSmallIcon(if(small!=0)small else context.applicationInfo.icon).setContentIntent(open).setColor(0xFFF16A3B.toInt())
        if(icon!=0)b.setLargeIcon(BitmapFactory.decodeResource(context.resources,icon))
        return b
      }
      if(canNotify&&options.optBoolean("persistentReminder")&&(next!=null||done)&&prefs.getString("dismissed",null)!=key) {
        val close=PendingIntent.getBroadcast(context,7303,Intent(context,ViviReceiver::class.java).setAction("vivi.close").putExtra("key",key),PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val title=if(next!=null)"Vivi • próxima atividade" else "Vivi • rotina concluída!"
        val detail=if(next!=null)next.getString("time")+" · "+next.getString("name")+" · "+(if(sameDay)next.optInt("count") else 0)+"/"+next.optInt("goal") else "Tudo feito por hoje. Até amanhã!"
        val b=builder("vivi-next").setContentTitle(title).setContentText(detail).setOngoing(true).setOnlyAlertOnce(true).setAutoCancel(false).setDeleteIntent(close)
        if(next!=null){val check=PendingIntent.getBroadcast(context,7304,Intent(context,ViviReceiver::class.java).setAction("vivi.check").putExtra("date",today).putExtra("taskId",next.optString("id")),PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE);b.addAction(Notification.Action.Builder(null,if(next.optInt("goal")>1)"+1 check" else "Concluir",check).build())}
        b.addAction(Notification.Action.Builder(null,"Fechar",close).build())
        manager.notify(7301,b.build())
      } else manager.cancel(7301)
      if(canNotify&&options.optBoolean("reminders"))pending.forEach {task ->
        val parts=task.getString("time").split(":");val time=parts[0].toInt()*60+parts[1].toInt()
        val reminderKey=key+"/"+task.get("id").toString()
        if(minutes>=time&&minutes-time<=15&&!prefs.getBoolean(reminderKey,false)) {
          manager.notify(reminderKey.hashCode(),builder("vivi-alerts-sound-v1").setContentTitle("Vivi • um passo de cada vez").setContentText(task.getString("name")).setAutoCancel(true).build())
          prefs.edit().putBoolean(reminderKey,true).apply()
        }
      }
      val upcoming=mutableListOf(1440)
      pending.forEach {task -> val p=task.getString("time").split(":");val t=p[0].toInt()*60+p[1].toInt();upcoming.addAll(listOf(t,t+30,t+120))}
      val nextMinute=upcoming.filter {it>minutes}.minOrNull() ?: 1440
      val trigger=Calendar.getInstance(zone);trigger.set(Calendar.SECOND,0);trigger.set(Calendar.MILLISECOND,0);trigger.add(Calendar.MINUTE,nextMinute-minutes)
      val alarms=context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
      alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,trigger.timeInMillis,alarm(context))
    } catch(e:Exception) { android.util.Log.w("ViviReminder","Unable to refresh reminders",e) }
  }
}
