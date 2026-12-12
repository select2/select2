QUnit.module('Selection containers - Inline search - Accessibility');

var MultipleSelection = require('select2/selection/multiple');
var InlineSearch = require('select2/selection/search');

var $ = require('jquery');

var Utils = require('select2/utils');
var Options = require('select2/options');
var options = new Options({});

QUnit.test('role attribute is set to searchbox', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  assert.equal(
    $selection.find('textarea').attr('role'),
    'searchbox',
    'The search box is marked as a search box'
  );
});

QUnit.test('aria-autocomplete attribute is present', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  assert.equal(
    $selection.find('textarea').attr('aria-autocomplete'),
    'list',
    'The search box is marked as autocomplete'
  );
});

QUnit.test(
  'aria-activedescendant should not be set initiailly',
  function (assert) {
    var $select = $('#qunit-fixture .multiple');

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    selection.bind(container, $('<span></span>'));

    // Update the selection so the search is rendered
    selection.update([]);

    var $search = $selection.find('textarea');

    assert.ok(
      !$search.attr('aria-activedescendant'),
      'The search box should not point to anything when it is first rendered'
    );
  }
);

QUnit.test(
  'aria-activedescendant should be set after highlight',
  function (assert) {
    var $select = $('#qunit-fixture .multiple');

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    selection.bind(container, $('<span></span>'));

    // Update the selection so the search is rendered
    selection.update([]);

    container.trigger('results:focus', {
      data: {
        _resultId: 'test'
      }
    });

    var $search = $selection.find('textarea');

    assert.equal(
      $search.attr('aria-activedescendant'),
      'test',
      'The search is pointing to the focused result'
    );
  }
);

QUnit.test(
  'activedescendant should remove if there is no ID',
  function (assert) {
    var $select = $('#qunit-fixture .multiple');

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    selection.bind(container, $('<span></span>'));

    // Update the selection so the search is rendered
    selection.update([]);

    var $search = $selection.find('textarea');
    $search.attr('aria-activedescendant', 'test');

    container.trigger('results:focus', {
      data: {}
    });

    assert.ok(
      !$search.attr('aria-activedescendant'),
      'There is no result for the search to be pointing to'
    );
  }
);

QUnit.test(
  'aria-activedescendant should be removed when closed',
  function (assert) {
    var $select = $('#qunit-fixture .multiple');

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    selection.bind(container, $('<span></span>'));

    // Update the selection so the search is rendered
    selection.update([]);

    var $search = $selection.find('textarea');
    $search.attr('aria-activedescendant', 'something');

    container.trigger('close');

    assert.ok(
      !$search.attr('aria-activedescendant'),
      'There is no active descendant when the dropdown is closed'
    );
  }
);

QUnit.test('aria-controls should not be set initiailly', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  var $search = $selection.find('textarea');

  assert.ok(
    !$search.attr('aria-controls'),
    'The search box should not point to the results when it is first rendered'
  );
});

QUnit.test('aria-controls should be set when opened', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  var $search = $selection.find('textarea');

  container.trigger('open');

  assert.ok(
    $search.attr('aria-controls'),
    'The search should point to the results when it is opened'
  );
});

QUnit.test('aria-controls should be removed when closed', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  var $search = $selection.find('textarea');
  $search.attr('aria-controls', 'something');

  container.trigger('close');

  assert.ok(
    !$search.attr('aria-controls'),
    'There are no results for the search box to point to when it is closed'
  );
});

QUnit.test('aria-label attribute is present', function (assert) {
  var $select = $('#qunit-fixture .multiple');

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  selection.bind(container, $('<span></span>'));

  // Update the selection so the search is rendered
  selection.update([]);

  assert.equal(
    $selection.find('textarea').attr('aria-label'),
    'Search',
    'The search box has a label'
  );
});

QUnit.test('the search box is labelled by the native label', function (assert) {
  var $fixture = $('#qunit-fixture');
  var $label = $('<label for="countries">Countries</label>').appendTo($fixture);
  var $select = $(
    '<select id="countries" multiple>' +
      '<option>Canada</option><option>Japan</option>' +
      '</select>'
  ).appendTo($fixture);

  var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
  var selection = new CustomSelection($select, options);
  var $selection = selection.render();

  var container = new MockContainer();
  container.id = 'countries';
  selection.bind(container, $('<span></span>'));

  var $search = $selection.find('textarea');

  assert.ok($label[0].id, 'The label gets a generated id');
  assert.strictEqual(
    $search.attr('aria-labelledby'),
    $label[0].id,
    'The search box is labelled by the native label'
  );
  assert.strictEqual(
    $search.attr('aria-label'),
    'Search',
    'The generic search label stays as the fallback name'
  );

  selection.destroy();
  assert.notOk($label[0].id, 'The generated label id is removed on destroy');
});

QUnit.test(
  'explicit aria-label on the select names the search box',
  function (assert) {
    var $fixture = $('#qunit-fixture');
    $('<label for="countries">Countries</label>').appendTo($fixture);
    var $select = $(
      '<select id="countries" multiple aria-label="Destinations">' +
        '<option>Canada</option><option>Japan</option>' +
        '</select>'
    ).appendTo($fixture);

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    container.id = 'countries';
    selection.bind(container, $('<span></span>'));

    var $search = $selection.find('textarea');

    assert.strictEqual(
      $search.attr('aria-label'),
      'Destinations',
      'The explicit aria-label is used for the search box'
    );
    assert.notOk(
      $search.attr('aria-labelledby'),
      'aria-labelledby is not set when aria-label is present'
    );
  }
);

QUnit.test(
  'explicit aria-labelledby on the select names the search box',
  function (assert) {
    var $fixture = $('#qunit-fixture');
    $('<label for="countries">Countries</label>').appendTo($fixture);
    $('<span id="shipping">Shipping</span>').appendTo($fixture);
    var $select = $(
      '<select id="countries" multiple aria-labelledby="shipping">' +
        '<option>Canada</option><option>Japan</option>' +
        '</select>'
    ).appendTo($fixture);

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    container.id = 'countries';
    selection.bind(container, $('<span></span>'));

    var $search = $selection.find('textarea');

    assert.strictEqual(
      $search.attr('aria-labelledby'),
      'shipping',
      'The explicit aria-labelledby is used for the search box'
    );
    assert.strictEqual(
      $search.attr('aria-label'),
      'Search',
      'The generic search label stays as the fallback name'
    );
  }
);

QUnit.test(
  'aria-label names the search box when aria-labelledby resolves to nothing',
  function (assert) {
    var $fixture = $('#qunit-fixture');
    var $select = $(
      '<select id="countries" multiple aria-label="Destinations"' +
        ' aria-labelledby="missing-id">' +
        '<option>Canada</option><option>Japan</option>' +
        '</select>'
    ).appendTo($fixture);

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    container.id = 'countries';
    selection.bind(container, $('<span></span>'));

    var $search = $selection.find('textarea');

    assert.strictEqual(
      $search.attr('aria-labelledby'),
      'missing-id',
      'The search box references the same ids as the selection'
    );
    assert.strictEqual(
      $search.attr('aria-label'),
      'Destinations',
      'The explicit aria-label is kept as the fallback name'
    );
  }
);

QUnit.test(
  'a blank aria-labelledby on the select is not copied to the search box',
  function (assert) {
    var $fixture = $('#qunit-fixture');
    var $select = $(
      '<select id="countries" multiple aria-label="Ports"' +
        ' aria-labelledby="   ">' +
        '<option>Canada</option><option>Japan</option>' +
        '</select>'
    ).appendTo($fixture);

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    container.id = 'countries';
    selection.bind(container, $('<span></span>'));

    var $search = $selection.find('textarea');

    assert.notOk(
      $search.attr('aria-labelledby'),
      'A whitespace-only aria-labelledby is not copied'
    );
    assert.strictEqual(
      $search.attr('aria-label'),
      'Ports',
      'The explicit aria-label names the search box'
    );
  }
);

QUnit.test(
  'an unlabelled select keeps the generic search label',
  function (assert) {
    var $select = $('#qunit-fixture .multiple');

    var CustomSelection = Utils.Decorate(MultipleSelection, InlineSearch);
    var selection = new CustomSelection($select, options);
    var $selection = selection.render();

    var container = new MockContainer();
    container.id = 'unlabelled';
    selection.bind(container, $('<span></span>'));

    var $search = $selection.find('textarea');

    assert.notOk(
      $search.attr('aria-labelledby'),
      'The rendered container fallback is not copied to the search box'
    );
    assert.strictEqual(
      $search.attr('aria-label'),
      'Search',
      'The generic search label names the search box'
    );
  }
);
