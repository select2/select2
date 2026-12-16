QUnit.module('Data adapters - Tags');

var SelectData = require('select2/data/select');
var Tags = require('select2/data/tags');

var $ = require('jquery');
var Options = require('select2/options');
var Utils = require('select2/utils');

var SelectTags = Utils.Decorate(SelectData, Tags);
var options = new Options({
  tags: true
});

QUnit.test('does not trigger on blank or null terms', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: ''
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'One');
      assert.equal(item.text, 'One');
    }
  );

  data.query(
    {
      term: null
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'One');
      assert.equal(item.text, 'One');
    }
  );
});

QUnit.test('white space is trimmed by default', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: '  '
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'One');
      assert.equal(item.text, 'One');
    }
  );

  data.query(
    {
      term: ' One '
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'One');
      assert.equal(item.text, 'One');
    }
  );
});

QUnit.test(
  'does not create option if text is same but lowercase',
  function (assert) {
    var data = new SelectTags($('#qunit-fixture .single'), options);

    data.query(
      {
        term: 'one'
      },
      function (data) {
        assert.equal(data.results.length, 1);

        var item = data.results[0];

        assert.equal(item.id, 'One');
        assert.equal(item.text, 'One');
      }
    );
  }
);

QUnit.test('does not trigger for additional pages', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      page: 2
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'One');
      assert.equal(item.text, 'One');
    }
  );
});

QUnit.test('creates tag at beginning', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: 'o'
    },
    function (data) {
      assert.equal(data.results.length, 2);

      var first = data.results[0];

      assert.equal(first.id, 'o');
      assert.equal(first.text, 'o');
    }
  );
});

QUnit.test('tags can be the only result', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: 'test'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'test');
      assert.equal(item.text, 'test');
    }
  );
});

QUnit.test('tags are injected as options', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: 'test'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var $children = $('#qunit-fixture .single option');

      assert.equal($children.length, 2);

      var $tag = $children.last();

      assert.equal($tag.val(), 'test');
      assert.equal($tag.text(), 'test');
    }
  );
});

QUnit.test('old tags are removed automatically', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.query(
    {
      term: 'first'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var $children = $('#qunit-fixture .single option');

      assert.equal($children.length, 2);
    }
  );

  data.query(
    {
      term: 'second'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var $children = $('#qunit-fixture .single option');

      assert.equal($children.length, 2);

      var $tag = $children.last();

      assert.equal($tag.val(), 'second');
      assert.equal($tag.text(), 'second');
    }
  );
});

QUnit.test('insertTag controls the tag location', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.insertTag = function (data, tag) {
    data.push(tag);
  };

  data.query(
    {
      term: 'o'
    },
    function (data) {
      assert.equal(data.results.length, 2);

      var item = data.results[1];

      assert.equal(item.id, 'o');
      assert.equal(item.text, 'o');
    }
  );
});

QUnit.test(
  'insertTag can be controlled through the options',
  function (assert) {
    var options = new Options({
      insertTag: function (data, tag) {
        data.push(tag);
      }
    });
    var data = new SelectTags($('#qunit-fixture .single'), options);

    data.query(
      {
        term: 'o'
      },
      function (data) {
        assert.equal(data.results.length, 2);

        var item = data.results[1];

        assert.equal(item.id, 'o');
        assert.equal(item.text, 'o');
      }
    );
  }
);

QUnit.test('createTag controls the tag object', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.createTag = function (params) {
    return {
      id: 0,
      text: params.term
    };
  };

  data.query(
    {
      term: 'test'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 0);
      assert.equal(item.text, 'test');
    }
  );
});

QUnit.test('createTag returns null for no tag', function (assert) {
  var data = new SelectTags($('#qunit-fixture .single'), options);

  data.createTag = function (params) {
    return null;
  };

  data.query(
    {
      term: 'o'
    },
    function (data) {
      assert.equal(data.results.length, 1);
    }
  );
});

QUnit.test('the createTag options customizes the function', function (assert) {
  var data = new SelectTags(
    $('#qunit-fixture .single'),
    new Options({
      tags: true,
      createTag: function (params) {
        return {
          id: params.term,
          text: params.term,
          tag: true
        };
      }
    })
  );

  data.query(
    {
      term: 'test'
    },
    function (data) {
      assert.equal(data.results.length, 1);

      var item = data.results[0];

      assert.equal(item.id, 'test');
      assert.equal(item.text, 'test');
      assert.equal(item.tag, true);
    }
  );
});

QUnit.test(
  'selecting a tag whose id matches an existing option selects only the tag - multiple',
  function (assert) {
    var $select = $(
      '<select multiple="multiple">' +
        '<option value="red">Red color</option>' +
        '<option value="blue">Blue color</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    var data = new SelectTags($select, options);
    var tag;

    data.query(
      {
        term: 'red'
      },
      function (data) {
        tag = data.results[0];
      }
    );

    assert.equal(tag.id, 'red', 'The tag is offered first');
    assert.equal(tag.text, 'red');

    data.select(tag);

    var $selected = $select.find('option:checked');

    assert.deepEqual($select.val(), ['red'], 'The value is not duplicated');
    assert.equal($selected.length, 1, 'Only one option is selected');
    assert.equal(
      $selected.text(),
      'red',
      'The option created for the tag is selected'
    );
  }
);

QUnit.test(
  'selecting a tag whose id matches an existing option selects only the tag - single',
  function (assert) {
    var $select = $(
      '<select>' +
        '<option value="">None</option>' +
        '<option value="red">Red color</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    var data = new SelectTags($select, options);
    var tag;

    data.query(
      {
        term: 'red'
      },
      function (data) {
        tag = data.results[0];
      }
    );

    data.select(tag);

    var $selected = $select.find('option:checked');

    assert.equal($select.val(), 'red');
    assert.equal(
      $selected.text(),
      'red',
      'The option created for the tag is selected'
    );
  }
);

QUnit.test(
  'unselecting a tag whose id matches an existing option keeps that option',
  function (assert) {
    var $select = $(
      '<select multiple="multiple">' +
        '<option value="red" selected="selected">Red color</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    var data = new SelectTags($select, options);
    var tag;

    data.query(
      {
        term: 'red'
      },
      function (data) {
        tag = data.results[0];
      }
    );

    data.select(tag);

    assert.deepEqual(
      $select.val(),
      ['red', 'red'],
      'The tag is selected next to the option that was already selected'
    );

    data.unselect(tag);

    var $selected = $select.find('option:checked');

    assert.equal($selected.length, 1, 'Only the tag is unselected');
    assert.equal($selected.text(), 'Red color');
  }
);

QUnit.test(
  'a tag that is already selected is offered with its own option',
  function (assert) {
    var $select = $('<select multiple="multiple"></select>');

    $('#qunit-fixture').append($select);

    var data = new SelectTags(
      $select,
      new Options({
        tags: true,
        createTag: function (params) {
          return {
            id: params.term,
            text: params.term + ' (new)'
          };
        }
      })
    );

    var first;
    var second;

    data.query(
      {
        term: 'red'
      },
      function (data) {
        first = data.results[0];
      }
    );

    data.select(first);

    data.query(
      {
        term: 'red'
      },
      function (data) {
        second = data.results[0];
      }
    );

    assert.equal(second.id, 'red');
    assert.strictEqual(
      second.element,
      first.element,
      'The selected option is reused'
    );
    assert.equal(
      $select.find('option').length,
      1,
      'A second option is not added for the same tag'
    );

    data.select(second);

    assert.deepEqual($select.val(), ['red'], 'The value is not duplicated');
  }
);

QUnit.test(
  'a tag can be selected after a later query removed its option',
  function (assert) {
    var $select = $(
      '<select multiple="multiple">' +
        '<option value="red">Red color</option>' +
        '</select>'
    );

    $('#qunit-fixture').append($select);

    var data = new SelectTags($select, options);
    var tag;

    data.query(
      {
        term: 'red'
      },
      function (data) {
        tag = data.results[0];
      }
    );

    data.query(
      {
        term: 'redd'
      },
      function () {}
    );

    assert.equal(
      $select.find('option[value="red"]').length,
      1,
      'The option for the first tag was removed'
    );

    data.select(tag);

    var $selected = $select.find('option:checked');

    assert.equal($selected.length, 1, 'Only one option is selected');
    assert.equal($selected.text(), 'red', 'The tag is selected');
  }
);
