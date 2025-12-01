
/* IMPORT */

import parse from 'regexp-simple-parser';
import {canNodeMatchNewline} from './utils';

/* MAIN */

const isIntraline = ( re: RegExp ): boolean => {

  try { // Just in case...

    const node = parse ( re );
    const {flags} = re;

    if ( canNodeMatchNewline ( node, flags, 10 ) ) return false;
    if ( canNodeMatchNewline ( node, flags, 13 ) ) return false;

    return true;

  } catch { // Let's be conservative...

    return false;

  }

};

/* EXPORT */

export default isIntraline;
