QUnit.module('Selection containers - Placeholders - Allow clear');

var Placeholder = require('select2/selection/placeholder');
var AllowClear = require('select2/selection/allowClear');

var SingleSelection = require('select2/selection/single');
var MultipleSelection = require('select2/selection/multiple');

var $ = require('jquery');
var Options = require('select2/options');
var Utils = require('select2/utils');

var AllowClearPlaceholder = Utils.Decorate(
  Utils.Decorate(SingleSelection, Placeholder),
  AllowClear
);

var AllowClearMultiplePlaceholder = Utils.Decorate(
  Utils.Decorate(MultipleSelection, Placeholder),
  AllowClear
);

var allowClearOptions = new Options({
  placeholder: {
    id: 'placeholder',
    text: 'This is the placeholder'
  },
  allowClear: true
});

var allowClearMultipleOptions = new Options({
  placeholder: {
    id: 'placeholder',
    text: 'This is the placeholder'
  },
  allowClear: true,
  multiple: true
});

QUnit.test('clear is not displayed for single placeholder', function (assert) {
  var selection = new AllowClearPlaceholder(
    $('#qunit-fixture .single-with-placeholder'),
    allowClearOptions
  );

  var $selection = selection.render();

  selection.update([
    {
      id: 'placeholder'
    }
  ]);

  assert.equal(
    $selection.find('.select2-selection__clear').length,
    0,
    'The clear icon should not be displayed'
  );
});

QUnit.test(
  'clear is not displayed for multiple placeholder',
  function (assert) {
    var selection = new AllowClearPlaceholder(
      $('#qunit-fixture .multiple'),
      allowClearOptions
    );

    var $selection = selection.render();

    selection.update([]);

    assert.equal(
      $selection.find('.select2-selection__clear').length,
      0,
      'The clear icon should not be displayed'
    );
  }
);

QUnit.test('clear is displayed for placeholder', function (assert) {
  var selection = new AllowClearPlaceholder(
    $('#qunit-fixture .single-with-placeholder'),
    allowClearOptions
  );

  var $selection = selection.render();

  selection.update([
    {
      id: 'one',
      test: 'one'
    }
  ]);

  assert.equal(
    $selection.find('.select2-selection__clear').length,
    1,
    'The clear icon should be displayed'
  );
});

QUnit.test('clear icon should have title displayed', function (assert) {
  var selection = new AllowClearPlaceholder(
    $('#qunit-fixture .single-with-placeholder'),
    allowClearOptions
  );

  var $selection = selection.render();

  selection.update([
    {
      id: 'one',
      test: 'one'
    }
  ]);

  var $clear = $selection.find('.select2-selection__clear');

  assert.equal(
    $clear.attr('title'),
    'Remove item',
    'The clear icon should have the singular title displayed'
  );
  assert.equal(
    $clear.attr('aria-label'),
    'Remove item',
    'The clear icon should have the singular aria-label displayed'
  );
});

QUnit.test(
  'clear icon should have the plural label for multiple selects',
  function (assert) {
    var selection = new AllowClearMultiplePlaceholder(
      $('#qunit-fixture .multiple'),
      allowClearMultipleOptions
    );

    var $selection = selection.render();

    selection.update([
      {
        id: 'one',
        test: 'one'
      }
    ]);

    var $clear = $selection.find('.select2-selection__clear');

    assert.equal(
      $clear.attr('title'),
      'Remove all items',
      'The clear icon should have the plural title displayed'
    );
    assert.equal(
      $clear.attr('aria-label'),
      'Remove all items',
      'The clear icon should have the plural aria-label displayed'
    );
  }
);

QUnit.test(
  'clear icon should use the translated removeItem message',
  function (assert) {
    var germanOptions = new Options({
      placeholder: {
        id: 'placeholder',
        text: 'This is the placeholder'
      },
      allowClear: true,
      language: 'de'
    });

    var selection = new AllowClearPlaceholder(
      $('#qunit-fixture .single-with-placeholder'),
      germanOptions
    );

    var $selection = selection.render();

    selection.update([
      {
        id: 'one',
        test: 'one'
      }
    ]);

    var $clear = $selection.find('.select2-selection__clear');

    assert.equal(
      $clear.attr('title'),
      'Element entfernen',
      'The clear icon should use the German removeItem title'
    );
    assert.equal(
      $clear.attr('aria-label'),
      'Element entfernen',
      'The clear icon should use the German removeItem aria-label'
    );
  }
);

QUnit.test(
  'clear icon should fall back to English removeItem when missing',
  function (assert) {
    var afrikaansOptions = new Options({
      placeholder: {
        id: 'placeholder',
        text: 'This is the placeholder'
      },
      allowClear: true,
      language: 'af'
    });

    var selection = new AllowClearPlaceholder(
      $('#qunit-fixture .single-with-placeholder'),
      afrikaansOptions
    );

    var $selection = selection.render();

    selection.update([
      {
        id: 'one',
        test: 'one'
      }
    ]);

    var $clear = $selection.find('.select2-selection__clear');

    assert.equal(
      $clear.attr('title'),
      'Remove item',
      'The clear icon should fall back to the English removeItem title'
    );
    assert.equal(
      $clear.attr('aria-label'),
      'Remove item',
      'The clear icon should fall back to the English removeItem aria-label'
    );
  }
);

QUnit.test('clicking clear will set the placeholder value', function (assert) {
  var $element = $('#qunit-fixture .single-with-placeholder');

  var selection = new AllowClearPlaceholder($element, allowClearOptions);
  var container = new MockContainer();

  var $selection = selection.render();

  selection.bind(container, $('<div></div>'));

  $element.val('One');
  selection.update([
    {
      id: 'One',
      text: 'One'
    }
  ]);

  var $remove = $selection.find('.select2-selection__clear');
  $remove.trigger('mousedown');

  assert.equal(
    $element.val(),
    'placeholder',
    'The value should have been reset to the placeholder'
  );
});

QUnit.test('clicking clear will trigger the unselect event', function (assert) {
  assert.expect(4);

  var $element = $('#qunit-fixture .single-with-placeholder');

  var selection = new AllowClearPlaceholder($element, allowClearOptions);
  var container = new MockContainer();

  var $selection = selection.render();

  selection.bind(container, $('<div></div>'));

  $element.val('One');
  selection.update([
    {
      id: 'One',
      text: 'One'
    }
  ]);

  selection.on('unselect', function (ev) {
    assert.ok(
      'data' in ev && ev.data,
      'The event should have been triggered with the data property'
    );

    assert.ok($.isPlainObject(ev.data), 'The data should be an object');

    assert.equal(ev.data.id, 'One', 'The data should be the unselected object');

    assert.equal(
      $element.val(),
      'placeholder',
      'The previous value should be unselected'
    );
  });

  var $remove = $selection.find('.select2-selection__clear');
  $remove.trigger('mousedown');
});

QUnit.test(
  'preventing the unselect event cancels the clearing',
  function (assert) {
    var $element = $('#qunit-fixture .single-with-placeholder');

    var selection = new AllowClearPlaceholder($element, allowClearOptions);
    var container = new MockContainer();

    var $selection = selection.render();

    selection.bind(container, $('<div></div>'));

    $element.val('One');
    selection.update([
      {
        id: 'One',
        text: 'One'
      }
    ]);

    selection.on('unselect', function (ev) {
      ev.prevented = true;
    });

    var $remove = $selection.find('.select2-selection__clear');
    $remove.trigger('mousedown');

    assert.equal(
      $element.val(),
      'One',
      'The placeholder should not have been set'
    );
  }
);

QUnit.test('clicking clear will trigger the clear event', function (assert) {
  assert.expect(5);

  var $element = $('#qunit-fixture .single-with-placeholder');

  var selection = new AllowClearPlaceholder($element, allowClearOptions);
  var container = new MockContainer();

  var $selection = selection.render();

  selection.bind(container, $('<div></div>'));

  $element.val('One');
  selection.update([
    {
      id: 'One',
      text: 'One'
    }
  ]);

  selection.on('clear', function (ev) {
    assert.ok(
      'data' in ev && ev.data,
      'The event should have been triggered with the data property'
    );

    assert.ok(Array.isArray(ev.data), 'The data should be an array');

    assert.equal(
      ev.data.length,
      1,
      'The data should contain one item for each value'
    );

    assert.equal(
      ev.data[0].id,
      'One',
      'The data should contain unselected objects'
    );

    assert.equal(
      $element.val(),
      'placeholder',
      'The previous value should be unselected'
    );
  });

  var $remove = $selection.find('.select2-selection__clear');
  $remove.trigger('mousedown');
});

QUnit.test(
  'preventing the clear event cancels the clearing',
  function (assert) {
    var $element = $('#qunit-fixture .single-with-placeholder');

    var selection = new AllowClearPlaceholder($element, allowClearOptions);
    var container = new MockContainer();

    var $selection = selection.render();

    selection.bind(container, $('<div></div>'));

    $element.val('One');
    selection.update([
      {
        id: 'One',
        text: 'One'
      }
    ]);

    selection.on('clear', function (ev) {
      ev.prevented = true;
    });

    var $remove = $selection.find('.select2-selection__clear');
    $remove.trigger('mousedown');

    assert.equal(
      $element.val(),
      'One',
      'The placeholder should not have been set'
    );
  }
);

QUnit.test('clear does not work when disabled', function (assert) {
  var $element = $('#qunit-fixture .single-with-placeholder');

  var selection = new AllowClearPlaceholder($element, allowClearOptions);
  var container = new MockContainer();

  var $selection = selection.render();

  selection.bind(container, $('<div></div>'));

  selection.update([
    {
      id: 'One',
      text: 'One'
    }
  ]);

  $element.val('One');
  selection.options.set('disabled', true);

  var $remove = $selection.find('.select2-selection__clear');
  $remove.trigger('mousedown');

  assert.equal(
    $element.val(),
    'One',
    'The placeholder should not have been set'
  );
});

QUnit.test(
  'clear button doesnt visually break selected options',
  function (assert) {
    var $element = $('<select></select>');

    var Selection = Utils.Decorate(
      Utils.Decorate(MultipleSelection, Placeholder),
      AllowClear
    );

    var selection = new Selection($element, allowClearOptions);
    var container = new MockContainer();

    var $container = $(
      '<span class="select2-container select2-container--default"></span>'
    );
    $('#qunit-fixture').append($container);

    var $selection = selection.render();
    $container.append($selection);
    $container.css('width', '100px');

    selection.bind(container, $container);

    selection.update([
      {
        id: '1',
        text: '1'
      }
    ]);

    var singleHeight = $container.height();

    selection.update([
      {
        id: '10',
        text: '10'
      },
      {
        id: '20',
        text: '20'
      }
    ]);

    var doubleHeight = $container.height();

    selection.update([
      {
        id: '1',
        text: '1'
      },
      {
        id: '2',
        text: '2'
      }
    ]);

    assert.notEqual(
      singleHeight,
      doubleHeight,
      'The height of the two different rows should be different'
    );

    assert.equal(
      $container.height(),
      doubleHeight,
      'There should be two full lines of selections'
    );
  }
);

QUnit.test('backspace in the search removes one choice', function (assert) {
  require('jquery.select2');
  var KEYS = require('select2/keys');

  var $select = $(
    '<select multiple>' +
      '<option value="one" selected>One</option>' +
      '<option value="two" selected>Two</option>' +
      '</select>'
  );

  $('#qunit-fixture').append($select);

  $select.select2({ allowClear: true, placeholder: 'Select' });

  var $search = $select.next().find('.select2-search__field');

  $search.trigger($.Event('keydown', { which: KEYS.BACKSPACE }));

  assert.deepEqual($select.val(), ['one'], 'Only the last choice is removed');

  $select.select2('destroy');
});

QUnit.test(
  'backspace in the search does not clear choices when searching',
  function (assert) {
    require('jquery.select2');
    var KEYS = require('select2/keys');

    var $select = $(
      '<select multiple>' +
        '<option value="one" selected>One</option>' +
        '<option value="two" selected>Two</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    $select.select2({ allowClear: true, placeholder: 'Select' });

    var $search = $select.next().find('.select2-search__field');
    $search.val('o');
    $search.trigger($.Event('keydown', { which: KEYS.BACKSPACE }));

    assert.deepEqual(
      $select.val(),
      ['one', 'two'],
      'Backspacing text does not clear the selected choices'
    );

    $select.select2('destroy');
  }
);

QUnit.test(
  'backspace outside the search still clears all choices',
  function (assert) {
    require('jquery.select2');
    var KEYS = require('select2/keys');

    var $select = $(
      '<select multiple>' +
        '<option value="one" selected>One</option>' +
        '<option value="two" selected>Two</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    $select.select2({ allowClear: true, placeholder: 'Select' });

    var $selection = $select.next().find('.select2-selection');
    $selection.trigger($.Event('keydown', { which: KEYS.BACKSPACE }));

    assert.equal(
      ($select.val() || []).length,
      0,
      'Backspace outside the search clears all choices'
    );

    $select.select2('destroy');
  }
);

QUnit.test('delete in the search clears all choices', function (assert) {
  require('jquery.select2');
  var KEYS = require('select2/keys');

  var $select = $(
    '<select multiple>' +
      '<option value="one" selected>One</option>' +
      '<option value="two" selected>Two</option>' +
      '</select>'
  );

  $('#qunit-fixture').append($select);

  $select.select2({ allowClear: true, placeholder: 'Select' });

  var $search = $select.next().find('.select2-search__field');
  $search.trigger($.Event('keydown', { which: KEYS.DELETE }));

  assert.equal(
    ($select.val() || []).length,
    0,
    'Delete still clears all choices from the search'
  );

  $select.select2('destroy');
});
