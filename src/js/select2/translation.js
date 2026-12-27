define(['require'], function (require) {
  function Translation(dict) {
    this.dict = dict || {};
  }

  Translation.prototype.all = function () {
    return this.dict;
  };

  Translation.prototype.get = function (key) {
    return this.dict[key];
  };

  Translation.prototype.extend = function (translation) {
    var messages = Object.assign({}, translation.all());

    // Label for clearing a single selection. A language without `removeItem`
    // uses its own `removeAllItems` before another language is tried.
    this.clearItem =
      this.clearItem || messages.removeItem || messages.removeAllItems;

    this.dict = Object.assign(messages, this.dict);
  };

  // Static functions

  Translation._cache = {};

  Translation.loadPath = function (path) {
    if (!(path in Translation._cache)) {
      var translations = require(path);

      Translation._cache[path] = translations;
    }

    return new Translation(Translation._cache[path]);
  };

  return Translation;
});
