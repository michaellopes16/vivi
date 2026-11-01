package expo.modules.vivinative

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.Settings

object ViviSoundChannels {
  private val attributes=AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()
  private fun uri(context:Context,name:String)=Uri.parse("android.resource://${context.packageName}/raw/$name")
  fun ensure(context:Context){
    if(Build.VERSION.SDK_INT<26)return
    val manager=context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    val definitions=listOf(
      listOf("vivi-main-sound-v1","Avisos da Vivi","vivi_passinho",""),
      listOf("vivi-alerts-sound-v1","Horários das atividades","vivi_boa_hora","vivi-alerts"),
      listOf("vivi-social-sound-v1","Cutucadas de amigos","vivi_cutucada","vivi-social"),
      listOf("vivi-celebration-sound-v1","Conquistas da rotina","vivi_chama_acesa","")
    )
    for(d in definitions){
      if(manager.getNotificationChannel(d[0])!=null)continue
      val old=if(d[3].isNotEmpty())manager.getNotificationChannel(d[3]) else null
      val channel=NotificationChannel(d[0],d[1],old?.importance ?: NotificationManager.IMPORTANCE_DEFAULT)
      val preserve=old!=null&&(old.sound==null||(Build.VERSION.SDK_INT>=30&&old.hasUserSetSound())||(old.sound!=Settings.System.DEFAULT_NOTIFICATION_URI&&old.sound?.scheme!="android.resource"))
      channel.setSound(if(preserve)old?.sound else uri(context,d[2]),attributes)
      if(old!=null){channel.enableVibration(old.shouldVibrate());old.vibrationPattern?.let {channel.vibrationPattern=it};channel.setShowBadge(old.canShowBadge());channel.lockscreenVisibility=old.lockscreenVisibility}
      manager.createNotificationChannel(channel)
    }
  }
  fun playCelebration(context:Context){
    Handler(Looper.getMainLooper()).post {
      val audio=context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
      val manager=context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
      if(audio.ringerMode!=AudioManager.RINGER_MODE_NORMAL||!manager.areNotificationsEnabled()||manager.currentInterruptionFilter!=NotificationManager.INTERRUPTION_FILTER_ALL)return@post
      ensure(context)
      val channel=if(Build.VERSION.SDK_INT>=26)manager.getNotificationChannel("vivi-celebration-sound-v1") else null
      if(channel!=null&&(channel.importance<NotificationManager.IMPORTANCE_DEFAULT||channel.sound==null))return@post
      val player=MediaPlayer()
      try{
        player.setAudioAttributes(attributes)
        player.setDataSource(context,channel?.sound ?: uri(context,"vivi_chama_acesa"))
        player.setVolume(.65f,.65f)
        player.setOnCompletionListener {it.release()}
        player.setOnErrorListener {p,_,_->p.release();true}
        player.setOnPreparedListener {it.start()}
        player.prepareAsync()
      }catch(_:Exception){player.release()}
    }
  }
}
