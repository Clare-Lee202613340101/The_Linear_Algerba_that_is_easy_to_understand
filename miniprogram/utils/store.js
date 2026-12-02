var READ_KEY = 'la_read_v1';

function getRead() {
  try {
    var v = wx.getStorageSync(READ_KEY);
    return v && typeof v === 'object' ? v : {};
  } catch (e) {
    return {};
  }
}

function isRead(id) {
  return !!getRead()[id];
}

function markRead(id) {
  try {
    var all = getRead();
    all[id] = Date.now();
    wx.setStorageSync(READ_KEY, all);
  } catch (e) {}
}

function countRead() {
  var all = getRead();
  var n = 0;
  for (var k in all) if (Object.prototype.hasOwnProperty.call(all, k)) n++;
  return n;
}

module.exports = { getRead: getRead, isRead: isRead, markRead: markRead, countRead: countRead };
