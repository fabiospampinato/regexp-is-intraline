
/* IMPORT */

import {describe} from 'fava';
import isIntraline from '../dist/index.js';

/* MAIN */

describe ( 'RegExp Is Intraline', it => {

  it ( 'handles newlines, escaped', t => {

    t.false ( isIntraline ( /\r/ ) );
    t.false ( isIntraline ( /\n/ ) );
    t.false ( isIntraline ( /\r\n/ ) );

  });

  it ( 'handles newlines, value', t => {

    t.false ( isIntraline ( /\12/ ) );
    t.false ( isIntraline ( /\15/ ) );

    t.false ( isIntraline ( /\x0A/ ) );
    t.false ( isIntraline ( /\x0D/ ) );

    t.false ( isIntraline ( /\u000A/ ) );
    t.false ( isIntraline ( /\u000D/ ) );
    t.false ( isIntraline ( /\u{A}/u ) );
    t.false ( isIntraline ( /\u{D}/u ) );

    t.false ( isIntraline ( /\cJ/ ) );
    t.false ( isIntraline ( /\cM/ ) );

    t.true ( isIntraline ( /\0/ ) );
    t.true ( isIntraline ( /\33/ ) );
    t.true ( isIntraline ( /\x33/ ) );
    t.true ( isIntraline ( /\u0033/ ) );
    t.true ( isIntraline ( /\u{33}/u ) );
    t.true ( isIntraline ( /\cA/ ) );

  });

  it ( 'handles newlines, wildcard', t => {

    t.false ( isIntraline ( /./s ) );

    t.true ( isIntraline ( /./ ) );

  });

  it ( 'handles character class escapes', t => {

    t.false ( isIntraline ( /\D/ ) );
    t.false ( isIntraline ( /\s/ ) );
    t.false ( isIntraline ( /\W/ ) );

    t.true ( isIntraline ( /\d/ ) );
    t.true ( isIntraline ( /\S/ ) );
    t.true ( isIntraline ( /\w/ ) );

  });

  it ( 'handles character class escapes, inside positive class', t => {

    t.false ( isIntraline ( /[\s]/ ) );
    t.false ( isIntraline ( /[\D]/ ) );
    t.false ( isIntraline ( /[\W]/ ) );

    t.true ( isIntraline ( /[\d]/ ) );
    t.true ( isIntraline ( /[\S]/ ) );
    t.true ( isIntraline ( /[\w]/ ) );

  });

  it ( 'handles character class escapes, inside negative class', t => {

    t.true ( isIntraline ( /[^\s]/ ) );
    t.true ( isIntraline ( /[^\D]/ ) );
    t.true ( isIntraline ( /[^\W]/ ) );

    t.false ( isIntraline ( /[^\d]/ ) );
    t.false ( isIntraline ( /[^\S]/ ) );
    t.false ( isIntraline ( /[^\w]/ ) );

  });

  it ( 'handles character class disjuctions, inside positive class', t => {

    t.false ( isIntraline ( /[\q{\r}]/v ) );
    t.false ( isIntraline ( /[\q{\n}]/v ) );
    t.false ( isIntraline ( /[\q{a|\r}]/v ) );
    t.false ( isIntraline ( /[\q{a|\n}]/v ) );
    t.false ( isIntraline ( /[\q{\r|\n}]/v ) );

    t.false ( isIntraline ( /[\q{a\r}]/v ) );
    t.false ( isIntraline ( /[\q{a\n}]/v ) );
    t.false ( isIntraline ( /[\q{a|a\r}]/v ) );
    t.false ( isIntraline ( /[\q{a|a\n}]/v ) );
    t.false ( isIntraline ( /[\q{a\r|a\n}]/v ) );

    t.true ( isIntraline ( /[\q{}]/v ) );
    t.true ( isIntraline ( /[\q{a}]/v ) );
    t.true ( isIntraline ( /[\q{a|b}]/v ) );
    t.true ( isIntraline ( /[\q{a|}]/v ) );
    t.true ( isIntraline ( /[\q{|a}]/v ) );

  });

  it ( 'handles newlines, inside alternatives', t => {

    t.false ( isIntraline ( /a\n/ ) );
    t.false ( isIntraline ( /\na/ ) );

    t.true ( isIntraline ( /abc/ ) );

  });

  it ( 'handles newlines, inside disjunctions', t => {

    t.false ( isIntraline ( /a|\n/ ) );
    t.false ( isIntraline ( /\n|a/ ) );

    t.true ( isIntraline ( /a|b/ ) );

  });

  it ( 'handles newlines, inside lookaheads', t => {

    t.false ( isIntraline ( /(?=\r)/ ) );
    t.false ( isIntraline ( /(?=\n)/ ) );

    t.false ( isIntraline ( /(?!\r)/ ) );
    t.false ( isIntraline ( /(?!\n)/ ) );

    t.true ( isIntraline ( /(?=a)/ ) );
    t.true ( isIntraline ( /(?!a)/ ) );

  });

  it ( 'handles newlines, inside lookbehinds', t => {

    t.false ( isIntraline ( /(?<=\r)/ ) );
    t.false ( isIntraline ( /(?<=\n)/ ) );

    t.false ( isIntraline ( /(?<!\r)/ ) );
    t.false ( isIntraline ( /(?<!\n)/ ) );

    t.true ( isIntraline ( /(?<=a)/ ) );
    t.true ( isIntraline ( /(?<!a)/ ) );

  });

  it ( 'handles newlines, inside groups', t => {

    t.false ( isIntraline ( /(\r)/ ) );
    t.false ( isIntraline ( /(\n)/ ) );

    t.false ( isIntraline ( /(?:\r)/ ) );
    t.false ( isIntraline ( /(?:\n)/ ) );

    t.false ( isIntraline ( /(?<foo>\r)/ ) );
    t.false ( isIntraline ( /(?<foo>\n)/ ) );

    t.true ( isIntraline ( /()/ ) );
    t.true ( isIntraline ( /(a)/ ) );
    t.true ( isIntraline ( /(?:)/ ) );
    t.true ( isIntraline ( /(?:a)/ ) );
    t.true ( isIntraline ( /(?<foo>)/ ) );
    t.true ( isIntraline ( /(?<foo>a)/ ) );

  });

  it ( 'handles newlines, inside modifier groups', t => {

    t.false ( isIntraline ( /(?s:.)/ ) );
    t.false ( isIntraline ( /(?s:.)/s ) );

    t.true ( isIntraline ( /(?-s:.)/ ) );
    t.true ( isIntraline ( /(?-s:.)/s ) );

  });

  it ( 'handles newlines, inside quantifiers', t => {

    t.false ( isIntraline ( /\r?/ ) );
    t.false ( isIntraline ( /\r??/ ) );
    t.false ( isIntraline ( /\r+/ ) );
    t.false ( isIntraline ( /\r+?/ ) );
    t.false ( isIntraline ( /\r*/ ) );
    t.false ( isIntraline ( /\r*?/ ) );
    t.false ( isIntraline ( /\r{2}/ ) );
    t.false ( isIntraline ( /\r{2}?/ ) );
    t.false ( isIntraline ( /\r{2,}/ ) );
    t.false ( isIntraline ( /\r{2,}?/ ) );
    t.false ( isIntraline ( /\r{2,5}/ ) );
    t.false ( isIntraline ( /\r{2,5}?/ ) );

    t.false ( isIntraline ( /\n?/ ) );
    t.false ( isIntraline ( /\n??/ ) );
    t.false ( isIntraline ( /\n+/ ) );
    t.false ( isIntraline ( /\n+?/ ) );
    t.false ( isIntraline ( /\n*/ ) );
    t.false ( isIntraline ( /\n*?/ ) );
    t.false ( isIntraline ( /\n{2}/ ) );
    t.false ( isIntraline ( /\n{2}?/ ) );
    t.false ( isIntraline ( /\n{2,}/ ) );
    t.false ( isIntraline ( /\n{2,}?/ ) );
    t.false ( isIntraline ( /\n{2,5}/ ) );
    t.false ( isIntraline ( /\n{2,5}?/ ) );

    t.true ( isIntraline ( /a?/ ) );
    t.true ( isIntraline ( /a??/ ) );
    t.true ( isIntraline ( /a+/ ) );
    t.true ( isIntraline ( /a+?/ ) );
    t.true ( isIntraline ( /a*/ ) );
    t.true ( isIntraline ( /a*?/ ) );
    t.true ( isIntraline ( /a{2}/ ) );
    t.true ( isIntraline ( /a{2}?/ ) );
    t.true ( isIntraline ( /a{2,}/ ) );
    t.true ( isIntraline ( /a{2,}?/ ) );
    t.true ( isIntraline ( /a{2,5}/ ) );
    t.true ( isIntraline ( /a{2,5}?/ ) );

  });

  it ( 'handles newlines, inside positive union class', t => {

    t.false ( isIntraline ( /[\r]/ ) );
    t.false ( isIntraline ( /[\n]/ ) );
    t.false ( isIntraline ( /[\r\n]/ ) );

    t.true ( isIntraline ( /[a]/ ) );

  });

  it ( 'handles newlines, inside negative union class', t => {

    t.false ( isIntraline ( /[^]/ ) );
    t.false ( isIntraline ( /[^a]/ ) );
    t.false ( isIntraline ( /[^\r]/ ) );
    t.false ( isIntraline ( /[^\n]/ ) );

    t.true ( isIntraline ( /[^\r\n]/ ) );
    t.true ( isIntraline ( /[^a\r\n]/ ) );

  });

  it ( 'handles newlines, inside intersection class', t => {

    t.false ( isIntraline ( /[\s&&[^\t]]/v ) );
    t.false ( isIntraline ( /[[\r\n]&&\s]/v ) );

    t.true ( isIntraline ( /[\s&&[a-z]]/v ) );
    t.true ( isIntraline ( /[\w&&\d]/v ) );

  });

  it ( 'handles newlines, inside subtraction class', t => {

    t.false ( isIntraline ( /[\s--\t]/v ) );
    t.false ( isIntraline ( /[\s--[a-z]]/v ) );

    t.true ( isIntraline ( /[\s--[\r\n]]/v ) );
    t.true ( isIntraline ( /[[a-z]--[b-y]]/v ) );

  });

  it ( 'handles newlines, inside class ranges', t => {

    t.false ( isIntraline ( /[\x00-\x20]/ ) );
    t.false ( isIntraline ( /[\x00-\x0A]/ ) );
    t.false ( isIntraline ( /[\x00-\x0D]/ ) );
    t.false ( isIntraline ( /[\x0A-\x0D]/ ) );
    t.false ( isIntraline ( /[\t-\r]/ ) );

    t.true ( isIntraline ( /[a-z]/ ) );
    t.true ( isIntraline ( /[A-Z]/ ) );
    t.true ( isIntraline ( /[0-9]/ ) );
    t.true ( isIntraline ( /[\x0E-\x20]/ ) );
    t.true ( isIntraline ( /[\x00-\x09]/ ) );

  });

  it ( 'handles anchors', t => {

    t.true ( isIntraline ( /^/ ) );
    t.true ( isIntraline ( /$/ ) );
    t.true ( isIntraline ( /\b/ ) );
    t.true ( isIntraline ( /\B/ ) );

  });

  it ( 'handles references', t => {

    t.true ( isIntraline ( /()\1/ ) );
    t.true ( isIntraline ( /(?<Foo>)\k<Foo>/ ) );

  });

  it ( 'handles unicode properties', t => {

    t.false ( isIntraline ( /\P{L}/u ) );
    t.false ( isIntraline ( /\P{Letter}/u ) );

    t.true ( isIntraline ( /\p{L}/u ) );
    t.true ( isIntraline ( /\p{Letter}/u ) );
    t.true ( isIntraline ( /\p{N}/u ) );
    t.true ( isIntraline ( /\p{Nd}/u ) );

    t.false ( isIntraline ( /\p{White_Space}/u ) );
    t.true ( isIntraline ( /\P{White_Space}/u ) );

  });

  it ( 'handles complex nested patterns', t => {

    t.false ( isIntraline ( /a(b|\n)c/ ) );
    t.false ( isIntraline ( /(a(b(c|\r)))/ ) );
    t.false ( isIntraline ( /(?:(?:\n))/ ) );

    t.true ( isIntraline ( /a(b|c)d/ ) );
    t.true ( isIntraline ( /(a(b(c|d)))/ ) );

  });

});
