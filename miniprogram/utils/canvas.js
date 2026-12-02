/* Canvas 2D 初始化：兼容不同基础库，自动处理 DPR */
function getDpr() {
  try {
    if (wx.getWindowInfo) return wx.getWindowInfo().pixelRatio || 1;
    return wx.getSystemInfoSync().pixelRatio || 1;
  } catch (e) {
    return 1;
  }
}

function setupCanvas(page, selector, callback, retry) {
  retry = retry == null ? 3 : retry;
  var query = wx.createSelectorQuery().in(page);
  query.select(selector).fields({ node: true, size: true }).exec(function (res) {
    var item = res && res[0];
    if (!item || !item.node || !item.width || !item.height) {
      if (retry > 0) {
        setTimeout(function () { setupCanvas(page, selector, callback, retry - 1); }, 120);
      } else {
        callback(null);
      }
      return;
    }
    var canvas = item.node;
    var ctx = canvas.getContext('2d');
    var dpr = getDpr();
    canvas.width = Math.round(item.width * dpr);
    canvas.height = Math.round(item.height * dpr);
    ctx.scale(dpr, dpr);
    callback({
      canvas: canvas,
      ctx: ctx,
      width: item.width,
      height: item.height,
      dpr: dpr
    });
  });
}

module.exports = { setupCanvas: setupCanvas, getDpr: getDpr };
