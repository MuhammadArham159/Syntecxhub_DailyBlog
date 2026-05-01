const { JSDOM } = require('jsdom');
const createDOMPurify = require('dompurify');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

const sanitizeHTML = (dirty) => {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['p','br','b','i','u','strong','em','h1','h2','h3','h4','ul','ol','li','blockquote','pre','code','a','img','span','div'],
    ALLOWED_ATTR: ['href','src','alt','class','target','rel'],
  });
};

module.exports = sanitizeHTML;