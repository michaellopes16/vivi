const {adapt}=require('../../lib/netlify-adapter.cjs');
exports.handler=adapt(require('../../api/game.js'));
