/*jshint browser: true */
QUnit.module('DOM integration');

QUnit.test('pageshow reflects a silently restored option', function (assert) {
  var $ = require('jquery');
  var Select2 = require('select2/core');
  var $select = $(
    '<select><option value="1">One</option>' +
      '<option value="1">Another</option></select>'
  ).appendTo('#qunit-fixture');
  var select = new Select2($select);
  var updates = 0;

  select.on('selection:update', function () {
    updates++;
  });
  $select.on('input change', function () {
    assert.ok(false, 'Restoring the display must not change the form');
  });

  $(window).trigger('pageshow');
  assert.equal(updates, 0, 'An unchanged selection was not rendered again');

  // History navigation can restore a different option without firing change.
  $select[0].selectedIndex = 1;
  $(window).trigger('pageshow');
  $(window).trigger('pageshow');

  assert.equal(select.$selection.text(), 'Another');
  assert.equal(updates, 1, 'Rendered once even with identical option values');
  select.destroy();
});

QUnit.test('pageshow restores multiple choices', function (assert) {
  var $ = require('jquery');
  var Select2 = require('select2/core');
  var $select = $(
    '<select multiple><option selected>One</option>' +
      '<option>Two</option></select>'
  ).appendTo('#qunit-fixture');
  var select = new Select2($select);
  var $other = $('<select><option>Test</option></select>').appendTo(
    '#qunit-fixture'
  );
  var other = new Select2($other);

  other.on('selection:update', function () {
    assert.ok(false, 'A destroyed instance must not be updated');
  });
  other.destroy();
  $other[0].selectedIndex = -1;
  $select[0].options[1].selected = true;
  $(window).trigger('pageshow');

  var choices = '.select2-selection__choice__display';
  assert.equal(select.$selection.find(choices).text(), 'OneTwo');

  $select[0].selectedIndex = -1;
  $(window).trigger('pageshow');
  assert.equal(select.$selection.find(choices).length, 0);
  select.destroy();
});

QUnit.test('pageshow respects a custom current method', function (assert) {
  var $ = require('jquery');
  var Select2 = require('select2/core');
  var SelectAdapter = require('select2/data/select');
  var Utils = require('select2/utils');
  var calls = 0;

  function CustomAdapter() {
    CustomAdapter.__super__.constructor.apply(this, arguments);
  }

  Utils.Extend(CustomAdapter, SelectAdapter);
  CustomAdapter.prototype.current = function (callback) {
    calls++;
    callback([]);
  };

  var $select = $('<select><option>One</option></select>').appendTo(
    '#qunit-fixture'
  );
  var select = new Select2($select, { dataAdapter: CustomAdapter });

  $(window).trigger('pageshow');
  assert.equal(calls, 1, 'Only read the selection during initialization');
  select.destroy();
});

QUnit.test('adding a new unselected option changes nothing', function (assert) {
  // Any browsers which support mutation observers will not trigger the event
  var expected = 4;
  if (window.MutationObserver) {
    expected = 2;
  } else if (!window.addEventListener) {
    expected = 2;
  }

  assert.expect(expected);

  var asyncDone = null;
  var syncDone = assert.async();

  if (expected != 2) {
    asyncDone = assert.async();
  }

  var $ = require('jquery');
  var Options = require('select2/options');
  var Select2 = require('select2/core');

  var $select = $(
    '<select>' + '<option>One</option>' + '<option>Two</option>' + '</select>'
  );

  $('#qunit-fixture').append($select);

  var select = new Select2($select);

  select.on('selection:update', function (args) {
    assert.equal(args.data.length, 1, 'There was more than one selection');

    assert.equal(
      args.data[0].id,
      'One',
      'The selection changed to something other than One'
    );

    if (expected != 2) {
      asyncDone();
    }
  });

  assert.equal($select.val(), 'One');

  var $option = $('<option>Three</option>');

  $select.append($option);

  assert.equal($select.val(), 'One');

  syncDone();
});

QUnit.test('adding a new selected option changes the value', function (assert) {
  // handle IE 8 not being supported
  var expected = 4;
  if (!window.MutationObserver && !window.addEventListener) {
    expected = 2;
  }

  assert.expect(expected);

  var asyncDone = null;
  var syncDone = assert.async();

  if (expected != 2) {
    asyncDone = assert.async();
  }

  var $ = require('jquery');
  var Options = require('select2/options');
  var Select2 = require('select2/core');

  var $select = $(
    '<select>' + '<option>One</option>' + '<option>Two</option>' + '</select>'
  );

  $('#qunit-fixture').append($select);

  var select = new Select2($select);

  select.on('selection:update', function (args) {
    assert.equal(args.data.length, 1, 'There was more than one selection');

    assert.equal(
      args.data[0].id,
      'Three',
      'The selection did not change to Three'
    );

    if (expected != 2) {
      asyncDone();
    }
  });

  assert.equal($select.val(), 'One');

  var $option = $('<option selected>Three</option>');

  $select.append($option);

  assert.equal($select.val(), 'Three');

  syncDone();
});

QUnit.test('removing an unselected option changes nothing', function (assert) {
  // Any browsers which support mutation observers will not trigger the event
  var expected = 4;
  if (!window.MutationObserver && !window.addEventListener) {
    expected = 2;
  }

  assert.expect(expected);

  var asyncDone = null;
  var syncDone = assert.async();

  if (expected != 2) {
    asyncDone = assert.async();
  }

  var $ = require('jquery');
  var Options = require('select2/options');
  var Select2 = require('select2/core');

  var $select = $(
    '<select>' + '<option>One</option>' + '<option>Two</option>' + '</select>'
  );

  $('#qunit-fixture').append($select);

  var select = new Select2($select);

  select.on('selection:update', function (args) {
    assert.equal(args.data.length, 1, 'There was more than one selection');

    assert.equal(
      args.data[0].id,
      'One',
      'The selection changed to something other than One'
    );

    if (expected != 2) {
      asyncDone();
    }
  });

  assert.equal($select.val(), 'One');

  $select.children().eq(1).remove();

  assert.equal($select.val(), 'One');

  syncDone();
});

QUnit.test('removing a selected option changes the value', function (assert) {
  // handle IE 8 not being supported
  var expected = 3;
  if (!window.MutationObserver && !window.addEventListener) {
    expected = 2;
  }

  assert.expect(expected);

  var asyncDone = null;
  var syncDone = assert.async();

  if (expected != 2) {
    asyncDone = assert.async();
  }

  var $ = require('jquery');
  var Options = require('select2/options');
  var Select2 = require('select2/core');

  var $select = $(
    '<select>' + '<option>One</option>' + '<option>Two</option>' + '</select>'
  );

  $('#qunit-fixture').append($select);

  var select = new Select2($select);

  select.on('selection:update', function (args) {
    assert.equal(args.data.length, 1, 'There was more than one selection');

    if (expected != 2) {
      asyncDone();
    }
  });

  assert.equal($select.val(), 'One');

  $select.children().eq(0).remove();

  assert.equal($select.val(), 'Two');

  syncDone();
});

QUnit.test('searching tags does not loose focus', function (assert) {
  assert.expect(1);

  var asyncDone = assert.async();
  var $ = require('jquery');
  var Options = require('select2/options');
  var Select2 = require('select2/core');

  var $select = $(
    '<select multiple="multiple">' +
      '  <option value="1">Text1</option>' +
      ' <option value="2">Text2</option>' +
      '</select>'
  );

  $('#qunit-fixture').append($select);

  var select = new Select2($select, { tags: true });

  var inputEl = select.selection.$search[0];
  inputEl.focus();

  var done = false;
  select.on('selection:update', function () {
    if (!done) {
      assert.equal(document.activeElement, inputEl);
      done = true;
      asyncDone();
    }
  });

  select.selection.trigger('query', { term: 'f' });
  select.selection.trigger('query', { term: 'ff' });
});

QUnit.test(
  'adding multiple options calls selection:update once',
  function (assert) {
    assert.expect(1);

    var asyncDone = assert.async();

    var $ = require('jquery');
    var Select2 = require('select2/core');

    var content = '<select>';
    var options = '';

    for (var i = 0; i < 4000; i++) {
      options += '<option>' + i + '</option>';
    }

    content += options;
    content += '</select>';

    var $select = $(content);

    $('#qunit-fixture').append($select);

    var select = new Select2($select);

    var eventCalls = 0;

    select.on('selection:update', function () {
      eventCalls++;
    });

    $select.html(options);

    setTimeout(function () {
      assert.equal(eventCalls, 1, 'selection:update was called more than once');
      asyncDone();
    }, 0);
  }
);
