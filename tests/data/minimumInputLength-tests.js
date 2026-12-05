QUnit.module('Data adapters - Minimum input length');

var MinimumInputLength = require('select2/data/minimumInputLength');
var $ = require('jquery');
var Options = require('select2/options');
var Utils = require('select2/utils');

function StubData() {
  this.called = false;
}

StubData.prototype.query = function (params, callback) {
  this.called = true;
};

var MinimumData = Utils.Decorate(StubData, MinimumInputLength);

QUnit.test('0 never displays the notice', function (assert) {
  var zeroOptions = new Options({
    minimumInputLength: 0
  });

  var data = new MinimumData(null, zeroOptions);

  data.trigger = function () {
    assert.ok(false, 'No events should be triggered');
  };

  data.query({
    term: ''
  });

  assert.ok(data.called);

  data = new MinimumData(null, zeroOptions);

  data.query({
    term: 'test'
  });

  assert.ok(data.called);
});

QUnit.test('< 0 never displays the notice', function (assert) {
  var negativeOptions = new Options({
    minimumInputLength: -1
  });

  var data = new MinimumData(null, negativeOptions);

  data.trigger = function () {
    assert.ok(false, 'No events should be triggered');
  };

  data.query({
    term: ''
  });

  assert.ok(data.called);

  data = new MinimumData(null, negativeOptions);

  data.query({
    term: 'test'
  });

  assert.ok(data.called);
});

QUnit.test('triggers when input is not long enough', function (assert) {
  var options = new Options({
    minimumInputLength: 10
  });

  var data = new MinimumData(null, options);

  data.trigger = function () {
    assert.ok(true, 'The event should be triggered.');
  };

  data.query({
    term: 'no'
  });

  assert.ok(!data.called);
});

QUnit.test('does not trigger when equal', function (assert) {
  var options = new Options({
    minimumInputLength: 10
  });

  var data = new MinimumData(null, options);

  data.trigger = function () {
    assert.ok(false, 'The event should not be triggered.');
  };

  data.query({
    term: '1234567890'
  });

  assert.ok(data.called);
});

QUnit.test('does not trigger when greater', function (assert) {
  var options = new Options({
    minimumInputLength: 10
  });

  var data = new MinimumData(null, options);

  data.trigger = function () {
    assert.ok(false, 'The event should not be triggered.');
  };

  data.query({
    term: '12345678901'
  });

  assert.ok(data.called);
});

QUnit.test('works with null term', function (assert) {
  var options = new Options({
    minimumInputLength: 1
  });

  var data = new MinimumData(null, options);

  data.trigger = function () {
    assert.ok(true, 'The event should be triggered');
  };

  data.query({});

  assert.ok(!data.called);
});

QUnit.test(
  'invalidating a search cancels its pending AJAX results',
  function (assert) {
    var AjaxData = require('select2/data/ajax');
    var AjaxMinimumData = Utils.Decorate(AjaxData, MinimumInputLength);
    var respond;
    var aborted = false;
    var results = 0;
    var data = new AjaxMinimumData(
      $('<select></select>'),
      new Options({
        minimumInputLength: 2,
        ajax: {
          transport: function (params, success) {
            respond = success;
            return {
              abort: function () {
                aborted = true;
              }
            };
          }
        }
      })
    );
    data.query({ term: 'ab' }, function () {
      results++;
    });
    data.query({ term: 'a' }, function () {
      results++;
    });
    assert.ok(aborted, 'The old request is aborted');
    respond({ results: [] });
    assert.equal(
      results,
      0,
      'A late result cannot replace the short-input notice'
    );
  }
);

QUnit.test(
  'invalidating a search cancels a delayed AJAX request',
  function (assert) {
    var done = assert.async();
    var AjaxData = require('select2/data/ajax');
    var AjaxMinimumData = Utils.Decorate(AjaxData, MinimumInputLength);
    var requests = 0;
    var data = new AjaxMinimumData(
      $('<select></select>'),
      new Options({
        minimumInputLength: 2,
        ajax: {
          delay: 10,
          transport: function () {
            requests++;
          }
        }
      })
    );
    data.query({ term: 'ab' }, function () {});
    data.query({ term: 'a' }, function () {});
    window.setTimeout(function () {
      assert.equal(requests, 0, 'The old delayed search is not sent');
      done();
    }, 30);
  }
);
