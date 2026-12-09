var $ = require('jquery');
var Utils = require('select2/utils');

QUnit.module('Utils - GetUniqueElementId');

QUnit.test('Adds a prefix to the existing ID if one exists', function (assert) {
  var $element = $('<select id="existing-id"></select>');

  var id = Utils.GetUniqueElementId($element[0]);

  assert.notEqual(id, 'existing-id');
  assert.notEqual(id.indexOf('existing-id'), -1);
});

QUnit.test('Generated random ID is not a number', function (assert) {
  var $element = $('<select></select>');

  var id = Utils.GetUniqueElementId($element[0]);

  assert.ok(isNaN(id));
});

QUnit.module('Utils - GetData');

QUnit.test('Boolean data attributes are parsed as booleans', function (assert) {
  var $element = $('<select data-allow-clear="false"></select>');

  assert.strictEqual(
    Utils.GetData($element[0], 'allow-clear'),
    false,
    'The string "false" was not converted to the boolean false'
  );

  $element = $('<select data-tags="true"></select>');

  assert.strictEqual(
    Utils.GetData($element[0], 'tags'),
    true,
    'The string "true" was not converted to the boolean true'
  );
});

QUnit.test('Numeric and null data attributes are parsed', function (assert) {
  var $element = $(
    '<select data-minimum-input-length="3" data-maximum-selection-length="-1" data-token-separators="null"></select>'
  );

  assert.strictEqual(
    Utils.GetData($element[0], 'minimum-input-length'),
    3,
    'The string "3" was not converted to the number 3'
  );
  assert.strictEqual(
    Utils.GetData($element[0], 'maximum-selection-length'),
    -1,
    'The string "-1" was not converted to the number -1'
  );
  assert.strictEqual(
    Utils.GetData($element[0], 'token-separators'),
    null,
    'The string "null" was not converted to null'
  );
});

QUnit.test(
  'Values that are not plain data values are kept as strings',
  function (assert) {
    var $element = $(
      '<select data-placeholder="Select an option" data-width="100px"></select>'
    );

    assert.strictEqual(
      Utils.GetData($element[0], 'placeholder'),
      'Select an option',
      'A plain string was changed'
    );
    assert.strictEqual(
      Utils.GetData($element[0], 'width'),
      '100px',
      'A value starting with digits was converted to a number'
    );
  }
);

QUnit.test(
  'The internal cache takes precedence over data attributes',
  function (assert) {
    var $element = $('<select data-allow-clear="false"></select>');

    Utils.StoreData($element[0], 'allow-clear', 'cached');

    assert.strictEqual(
      Utils.GetData($element[0], 'allow-clear'),
      'cached',
      'The cached value was replaced by the data attribute'
    );
  }
);

QUnit.module('Utils - RemoveData');

QUnit.test('The data-select2-id attribute is removed', function (assert) {
  var $element = $('<select data-select2-id="test"></select>');

  Utils.RemoveData($element[0]);

  assert.notEqual(
    $element.attr('data-select2-id'),
    'test',
    'The internal attribute was not removed when the data was cleared'
  );
});

QUnit.test('The internal cache for the element is cleared', function (assert) {
  var $element = $('<select data-select2-id="test"></select>');

  Utils.__cache.test = {
    foo: 'bar'
  };

  Utils.RemoveData($element[0]);

  assert.equal(Utils.__cache.test, null, 'The cache should now be empty');
});

QUnit.test('Calling it on an element without data works', function (assert) {
  assert.expect(0);

  var $element = $('<select></select>');

  Utils.RemoveData($element[0]);
});
