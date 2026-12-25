QUnit.module('Selection containers - Inline search');

var MultipleSelection = require('select2/selection/multiple');
var InlineSearch = require('select2/selection/search');

var $ = require('jquery');
var Options = require('select2/options');
var Utils = require('select2/utils');

var options = new Options({});

QUnit.test('backspace will remove a choice', function (assert) {
  assert.expect(3);

  var KEYS = require('select2/keys');

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // The unselect event should be triggered at some point
  selection.on('unselect', function () {
    assert.ok(true, 'A choice was unselected');
  });

  // Add some selections and render the search
  selection.update([
    {
      id: '1',
      text: 'One'
    }
  ]);

  var $search = $selection.find('textarea');
  var $choices = $selection.find('.select2-selection__choice');

  assert.equal($search.length, 1, 'The search was visible');
  assert.equal($choices.length, 1, 'The choice was rendered');

  // Trigger the backspace on the search
  var backspace = $.Event('keydown', {
    which: KEYS.BACKSPACE
  });
  $search.trigger(backspace);
});

QUnit.test('backspace will set the search text', function (assert) {
  assert.expect(3);

  var KEYS = require('select2/keys');

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Add some selections and render the search
  selection.update([
    {
      id: '1',
      text: 'One'
    }
  ]);

  var $search = $selection.find('textarea');
  var $choices = $selection.find('.select2-selection__choice');

  assert.equal($search.length, 1, 'The search was visible');
  assert.equal($choices.length, 1, 'The choice was rendered');

  // Trigger the backspace on the search
  var backspace = $.Event('keydown', {
    which: KEYS.BACKSPACE
  });
  $search.trigger(backspace);

  assert.equal($search.val(), 'One', 'The search text was set');
});

QUnit.test('updating selection does not shift the focus', function (assert) {
  // Check for IE 8, which triggers a false negative during testing
  if (window.attachEvent && !window.addEventListener) {
    // We must expect 0 assertions or the test will fail
    assert.expect(0);
    return;
  }

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Update the selection so the search is rendered
  selection.update([]);

  // Make it visible so the browser can place focus on the search
  $container.append($selection);

  var $search = $selection.find('textarea');
  $search.trigger('focus');

  assert.equal($search.length, 1, 'The search was not visible');

  assert.equal(
    document.activeElement,
    $search[0],
    'The search did not have focus originally'
  );

  // Trigger an update, this should redraw the search box
  selection.update([]);

  assert.equal($search.length, 1, 'The search box disappeared');

  assert.equal(
    document.activeElement,
    $search[0],
    'The search did not have focus after the selection was updated'
  );
});

QUnit.test('the focus event shifts the focus', function (assert) {
  // Check for IE 8, which triggers a false negative during testing
  if (window.attachEvent && !window.addEventListener) {
    // We must expect 0 assertions or the test will fail
    assert.expect(0);
    return;
  }

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Update the selection so the search is rendered
  selection.update([]);

  // Make it visible so the browser can place focus on the search
  $container.append($selection);

  // The search should not be automatically focused

  var $search = $selection.find('textarea');

  assert.notEqual(
    document.activeElement,
    $search[0],
    'The search had focus originally'
  );

  assert.equal($search.length, 1, 'The search was not visible');

  // Focus the container

  container.trigger('focus');

  // Make sure it focuses the search

  assert.equal($search.length, 1, 'The search box disappeared');

  assert.equal(
    document.activeElement,
    $search[0],
    'The search did not have focus originally'
  );
});

QUnit.test('search box without text should propagate click', function (assert) {
  assert.expect(1);

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Update the selection so the search is rendered
  selection.update([]);

  // Make it visible so the browser can place focus on the search
  $container.append($selection);

  $selection.on('click', function () {
    assert.ok(true, 'The click event should not have been trapped');
  });

  var $search = $selection.find('textarea');
  $search.trigger('click');
});

QUnit.test(
  'search box with text should not propagate click',
  function (assert) {
    assert.expect(0);

    var $container = $('#qunit-fixture .event-container');
    var container = new MockContainer();

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

    var $element = $('#qunit-fixture .multiple');
    var selection = new CustomSelection($element, options);

    var $selection = selection.render();
    selection.bind(container, $container);

    // Update the selection so the search is rendered
    selection.update([]);

    // Make it visible so the browser can place focus on the search
    $container.append($selection);

    $selection.on('click', function () {
      assert.ok(false, 'The click event should have been trapped');
    });

    var $search = $selection.find('textarea');
    $search.val('test');
    $search.trigger('click');
  }
);

QUnit.test('search box with text should not close dropdown', function (assert) {
  assert.expect(0);

  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Update the selection so the search is rendered
  selection.update([]);

  // Make it visible so the browser can place focus on the search
  $container.append($selection);

  container.on('close', function () {
    assert.ok(false, 'The dropdown should not have closed');
  });

  var $search = $selection.find('textarea');
  $search.val('test');
  $search.trigger('click');
});

QUnit.skip('search box defaults autocomplete to off', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  assert.equal(
    $selection.find('textarea').attr('autocomplete'),
    'off',
    'The search box has autocomplete disabled'
  );
});

QUnit.skip('search box sets autocomplete from options', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var autocompleteOptions = new Options({
    autocomplete: 'country-name'
  });

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, autocompleteOptions);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  assert.equal(
    $selection.find('textarea').attr('autocomplete'),
    'country-name',
    'The search box sets the right autocomplete attribute'
  );
});

QUnit.test('close does not scroll to the search', function (assert) {
  var $container = $('#qunit-fixture .event-container');
  var container = new MockContainer();

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

  var $element = $('#qunit-fixture .multiple');
  var selection = new CustomSelection($element, options);

  var $selection = selection.render();
  selection.bind(container, $container);

  // Update the selection so the search is rendered
  selection.update([]);

  $container.append($selection);

  var $search = $selection.find('textarea');

  // Record the focus options
  var focusOptions = null;
  var nativeFocus = $search[0].focus;

  $search[0].focus = function (opts) {
    focusOptions = opts;

    return nativeFocus.apply(this, arguments);
  };

  container.trigger('close');

  assert.ok(
    focusOptions != null && focusOptions.preventScroll === true,
    'The focus must be restored without scrolling the page'
  );

  assert.equal(
    document.activeElement,
    $search[0],
    'After close, focus must be set to the search'
  );
});

QUnit.test(
  'select clears the search when the dropdown stays open',
  function (assert) {
    var $container = $('#qunit-fixture .event-container');
    var container = new MockContainer();

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

    var $element = $('#qunit-fixture .multiple');
    var selection = new CustomSelection(
      $element,
      new Options({ closeOnSelect: false })
    );

    var $selection = selection.render();
    selection.bind(container, $container);

    // Update the selection so the search is rendered
    selection.update([]);

    var $search = $selection.find('textarea');
    $search.val('Ala');

    var queries = [];

    selection.on('query', function (params) {
      queries.push(params.term);
    });

    container.trigger('select', {
      data: {
        id: 'AK',
        text: 'Alaska'
      }
    });

    assert.equal($search.val(), '', 'The search should be cleared');
    assert.deepEqual(
      queries,
      [''],
      'The results should be queried again without the old search term'
    );
  }
);

QUnit.test(
  'select leaves the search to close when the dropdown closes',
  function (assert) {
    var $container = $('#qunit-fixture .event-container');
    var container = new MockContainer();

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);

    var $element = $('#qunit-fixture .multiple');
    var selection = new CustomSelection($element, options);

    var $selection = selection.render();
    selection.bind(container, $container);

    // Update the selection so the search is rendered
    selection.update([]);

    var $search = $selection.find('textarea');
    $search.val('Ala');

    selection.on('query', function () {
      assert.ok(
        false,
        'No query should be made for a dropdown that is closing'
      );
    });

    container.trigger('select', {
      data: {
        id: 'AK',
        text: 'Alaska'
      }
    });

    assert.equal(
      $search.val(),
      'Ala',
      'The search is cleared by the close that follows, not by the select'
    );
  }
);
