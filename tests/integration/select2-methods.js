QUnit.module('select2(data)');

var $ = require('jquery');
var Select2 = require('select2/core');
var Options = require('select2/options');

QUnit.test('single default selection returned', function (assert) {
  var $select = $(
    '<select>' +
      '<option>One</option>' +
      '<option>Two</option>' +
      '<option value="3" selected>Three</option>' +
      '</select>'
  );
  var options = new Options({});

  var select = new Select2($select, options);

  var items = select.data();

  assert.equal(items.length, 1, 'The one selected item should be returned');

  var first = items[0];

  assert.equal(first.id, '3', 'The first option was correct');

  assert.equal(first.text, 'Three', 'The first option was correct');
});

QUnit.test('multiple default selections returned', function (assert) {
  var $select = $(
    '<select multiple>' +
      '<option selected>One</option>' +
      '<option>Two</option>' +
      '<option value="3" selected>Three</option>' +
      '</select>'
  );
  var options = new Options({});

  var select = new Select2($select, options);

  var items = select.data();

  assert.equal(items.length, 2, 'The two selected items should be returned');

  var first = items[0];

  assert.equal(first.id, 'One', 'The first option was correct');

  var second = items[1];

  assert.equal(second.id, '3', 'The option value should be pulled correctly');
});

QUnit.module('select2(val)');

QUnit.test('single value matches jquery value', function (assert) {
  var $select = $(
    '<select>' +
      '<option>One</option>' +
      '<option>Two</option>' +
      '<option value="3" selected>Three</option>' +
      '</select>'
  );
  var options = new Options({});

  var select = new Select2($select, options);

  var value = select.val();

  assert.equal(value, '3', 'The value should match the option tag attribute');

  assert.equal(value, $select.val(), 'The value should match the jquery value');
});

QUnit.test('multiple value matches the jquery value', function (assert) {
  var $select = $(
    '<select multiple>' +
      '<option selected>One</option>' +
      '<option>Two</option>' +
      '<option value="3" selected>Three</option>' +
      '</select>'
  );
  var options = new Options({});

  var select = new Select2($select, options);

  var value = select.val();

  assert.equal(value.length, 2, 'Two options should be selected');

  assert.deepEqual(
    value,
    ['One', '3'],
    'The values should match the option tag attribute'
  );

  assert.deepEqual(
    value,
    $select.val(),
    'The values should match the jquery values'
  );
});

QUnit.test(
  'selection and clearing of data from ajax source',
  function (assert) {
    var asyncDone = assert.async();

    var dataURL = 'http://127.0.0.1/test';
    $.mockjax({
      url: dataURL,
      responseText: { results: [{ id: 6128, text: '6128' }] },
      logging: 1
    });

    var $container = $('#qunit-fixture');
    var $select = $('<select></select>');
    $container.append($select);

    var select = new Select2($select, {
      ajax: { url: dataURL },
      multiple: true
    });

    assert.equal(
      $select.find(':selected').length,
      0,
      'No items should be selected'
    );

    // Open the dropdown menu, to perform an AJAX request
    select.selection.trigger('query', { term: '6128' });

    var selectionStatus = null;
    select.on('results:all', function () {
      // First call: select a result from the dropdown menu
      if (selectionStatus === null) {
        $('.select2-results__option').trigger('mouseup');
        assert.equal(
          $select.find(':selected').length,
          1,
          'One item should be selected'
        );

        // Trigger a second call
        selectionStatus = true;
        select.selection.trigger('query', { term: '6128' });

        // Second call: unselect the previously-selected item
      } else if (selectionStatus == true) {
        $('.select2-results__option[aria-selected=true]').trigger('mouseup');
        assert.equal(
          $select.find(':selected').length,
          0,
          'The previously-selected item should have been unselected'
        );

        selectionStatus = false;
        asyncDone();
      }
    });
  }
);

QUnit.test(
  'multiple selection and clearing of grouped options',
  function (assert) {
    var $container = $('#qunit-fixture');
    var $select = $('<select></select>');
    $container.append($select);

    var data = [
      {
        text: 'Group 1',
        children: [
          {
            id: 1,
            text: 'Option 1.1'
          },
          {
            id: 2,
            text: 'Option 1.2'
          }
        ]
      },
      {
        text: 'Group 2',
        children: [
          {
            id: 3,
            text: 'Option 2.1'
          },
          {
            id: 4,
            text: 'Option 2.2'
          }
        ]
      }
    ];

    var select = new Select2($select, {
      multiple: true,
      data: data
    });

    $select.val(['3', '1']);
    $select.trigger('change');

    assert.equal(
      $select.find(':selected').length,
      2,
      'Two items should be selected'
    );

    // Remove the first item
    $container.find('.select2-selection__choice__remove').trigger('click');

    var $selections = $('.select2-selection__choice');
    assert.equal($selections.length, 1, 'One item should remain selected');

    // Open the dropdown menu
    select.selection.trigger('query', { term: 'Option' });

    // Remove the second selection by clicking on the item in the dropdown
    $('.select2-results__option[aria-selected=true]').trigger('mouseup');

    assert.notOk(
      $select.find(':selected').length,
      'No items should be selected'
    );
  }
);

QUnit.module('select2 disabled state');

QUnit.test(
  'a select inside a disabled fieldset is disabled',
  function (assert) {
    var $fieldset = $(
      '<fieldset disabled>' +
        '<select><option>One</option></select>' +
        '</fieldset>'
    );

    $('#qunit-fixture').append($fieldset);

    var $select = $fieldset.find('select');
    var select = new Select2($select, new Options({}));

    assert.ok(select.isDisabled(), 'Select2 should be disabled');

    assert.ok(
      select.$container[0].classList.contains('select2-container--disabled'),
      'The container should be marked as disabled'
    );

    assert.notOk(
      $select[0].disabled,
      'The disabled property of the select itself should not be changed'
    );
  }
);

QUnit.test('a select inside an enabled fieldset is enabled', function (assert) {
  var $fieldset = $(
    '<fieldset>' + '<select><option>One</option></select>' + '</fieldset>'
  );

  $('#qunit-fixture').append($fieldset);

  var select = new Select2($fieldset.find('select'), new Options({}));

  assert.notOk(select.isDisabled(), 'Select2 should be enabled');
});

QUnit.module('select2 search accessibility');

QUnit.test.each(
  'aria-activedescendant follows the highlight when filtering',
  { single: false, multiple: true },
  function (assert, multiple) {
    var $fixture = $('#qunit-fixture');
    var $select = $(
      '<select>' +
        '<option>Alpha</option>' +
        '<option>Beta</option>' +
        '<option disabled>Gamma</option>' +
        '</select>'
    )
      .prop('multiple', multiple)
      .appendTo($fixture);

    var select = new Select2($select, { dropdownParent: $fixture });
    select.open();

    var $search = $fixture.find('.select2-search__field');
    var attribute = 'aria-activedescendant';

    function checkReferences(id, state) {
      assert.strictEqual(
        select.$selection.attr(attribute),
        id,
        'Combobox ' + state
      );
      assert.strictEqual($search.attr(attribute), id, 'Search field ' + state);
    }

    function checkHighlight(text) {
      var $result = select.results.getHighlightedResults();
      var id = $result.attr('id');
      assert.strictEqual($result.text(), text, text + ' is highlighted');
      assert.strictEqual(
        document.getElementById(id),
        $result[0],
        'The ID resolves to the highlighted option'
      );
      checkReferences(id, 'points to ' + text);
    }

    checkHighlight('Alpha');

    $search.val('z').trigger('input');
    assert.strictEqual(
      select.$results.find('.select2-results__message').length,
      1,
      'The no-results message is shown'
    );
    checkReferences(undefined, 'has no active descendant with no matches');

    $search.val('be').trigger('input');
    checkHighlight('Beta');

    $search.val('g').trigger('input');
    assert.strictEqual(
      select.$results.text(),
      'Gamma',
      'Only the disabled option matches'
    );
    checkReferences(undefined, 'has no active descendant for disabled results');

    $search.val('').trigger('input');
    checkHighlight('Alpha');

    var messages = [
      {
        message: 'inputTooShort',
        args: { minimum: 2, input: 'a' }
      },
      {
        message: 'inputTooLong',
        args: { maximum: 2, input: 'alpha' }
      },
      {
        message: 'maximumSelected',
        args: { maximum: 1 }
      },
      {
        message: 'errorLoading'
      }
    ];

    messages.forEach(function (message, index) {
      select.trigger('results:message', message);
      assert.strictEqual(
        select.$results.find('.select2-results__message').length,
        1,
        message.message + ' warning is shown'
      );
      checkReferences(
        undefined,
        'has no active descendant for ' + message.message
      );

      if (index < messages.length - 1) {
        $search.val('z').trigger('input');
        $search.val('').trigger('input');
        checkHighlight('Alpha');
      }
    });

    $search.val('z').trigger('input');
    $search.val('').trigger('input');
    checkHighlight('Alpha');

    select.close();
    checkReferences(undefined, 'has no active descendant after closing');
    select.destroy();
  }
);
