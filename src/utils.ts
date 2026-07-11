
/* IMPORT */

import type {Node, NodeCharacterClassChild} from 'regexp-simple-parser';
import type {CR, LF} from './types';

/* MAIN */

const canNodeMatchNewline = ( node: Node | NodeCharacterClassChild, flags: string, newline: CR | LF ): boolean => {

  const {type} = node;

  if ( type === 'anchor' || type === 'reference' ) {

    return false;

  } else if ( type === 'alternative' || type === 'disjunction' || type === 'character-class-disjunction' || type === 'character-class-string' ) {

    return node.children.some ( node => canNodeMatchNewline ( node, flags, newline ) );

  } else if ( type === 'quantifier' ) {

    return canNodeMatchNewline ( node.children[0], flags, newline );

  } else if ( type === 'character-class' ) {

    const {subtype, negative, children} = node;

    if ( subtype === 'union' ) {

      const canMatch = children.some ( child => canNodeMatchNewline ( child, flags, newline ) );

      return canMatch === !negative;

    } else if ( subtype === 'intersection' ) {

      const canMatch = children.every ( node => canNodeMatchNewline ( node, flags, newline ) );

      return canMatch === !negative;

    } else if ( subtype === 'subtraction' ) {

      const canMatch = canNodeMatchNewline ( children[0], flags, newline ) && !canNodeMatchNewline ( children[1], flags, newline );

      return canMatch === !negative;

    } else {

      throw new Error ( 'Unsupported' );

    }

  } else if ( type === 'character-class-range' ) {

    const {fromCodePoint, toCodePoint} = node;

    return newline >= fromCodePoint && newline <= toCodePoint;

  } else if ( type === 'character-class-escape' ) {

    const {value} = node;

    return value === 'D' || value === 's' || value === 'W';

  } else if ( type === 'dot' ) {

    return flags.includes ( 's' );

  } else if ( type === 'group' ) {

    const {subtype, children} = node;

    if ( !children.length ) return false;

    if ( subtype === 'non-capturing' && node.flags ) {

      const {enabled, disabled} = node.flags;
      const flagsNext = `${flags}${enabled}`.split ( '' ).filter ( flag => !disabled.includes ( flag ) ).join ( '' );

      return canNodeMatchNewline ( children[0], flagsNext, newline );

    } else {

      return canNodeMatchNewline ( children[0], flags, newline );

    }

  } else if ( type === 'property' ) {

    const {name, negative} = node;
    const re = getPropertyRe ( name );
    const canMatch = re.test ( String.fromCharCode ( newline ) );

    return canMatch === !negative;

  } else if ( type === 'value' ) {

    return node.codePoint === newline;

  } else {

    throw new Error ( 'Unsupported' );

  }

};

const getPropertyRe = (() => {

  const cache: Record<string, RegExp> = {};

  return ( name: string ): RegExp => {

    return cache[name] ??= new RegExp ( `^\\p{${name}}$`, 'u' );

  };

})();

/* EXPORT */

export {canNodeMatchNewline, getPropertyRe};
