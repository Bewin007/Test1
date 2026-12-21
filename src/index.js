const _ = require('lodash');

function summarizeTags(tags) {
  if (!Array.isArray(tags)) {
    throw new TypeError('tags must be an array');
  }

  return _.uniq(tags.map((tag) => tag.trim()).filter(Boolean));
}

if (require.main === module) {
  const tags = process.argv.slice(2);
  console.log(summarizeTags(tags).join(', '));
}

module.exports = { summarizeTags };
