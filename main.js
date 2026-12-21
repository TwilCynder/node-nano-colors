const reset_esc = "\x1b[0m";
const codes = {
    black: '30',
    bblack: '90',
    red: '31',
    bred: '91',
    green: '32',
    bgreen: '92',
    yellow: '33',
    byellow: '93',
    blue: '34',
    bblue: '94',
    magenta: '35',
    bmagenta: '95',
    cyan: '36',
    bcyan: '96',
    white: '37',
    bwhite: '97',
    default: '39',

    bold : "1",
    italics : "3",
    underline : "4"
}

/** @typedef {string | number} SGRCode */
/** @typedef {(keyof typeof codes) | (string & {})} FormatName */
/** @param {SGRCode} code  */
export function sgrEscapeSequence(code){
    return `\x1b[${code}m`;
}

/** @param {string=} string @param {SGRCode} code */
export function formatCode(string, code){
    return sgrEscapeSequence(code) + string + reset_esc;
}

/** @param {string} string @param {FormatName} formatName  */
export function format(string, formatName){
    return sgrEscapeSequence(codes[formatName] ?? "") + string + reset_esc;
}

function rgbCode(r, g, b){
    return `38;2;${r};${g};${b}`;
}

/** @param {string} text  */
export function rgbText(text, r, g, b){
    return formatCode(text, rgbCode(r, g, b));
}

class FormatCode {constructor(/** @type {SGRCode}*/ code){this.code = code}}

/** @param {FormatCode | string} nameOrCode  */
function getCodeFrom(nameOrCode){
    return nameOrCode instanceof FormatCode ? nameOrCode.code : codes[nameOrCode];
}

export function fmtRgb(r, g, b){
    return new FormatCode(rgbCode(r, g, b));
}

/** @param {SGRCode} code  */
export function fmtCode(code){
    return new FormatCode(code);
}

/**
 * @param {any} text
 * @param  {...FormatName} formats
 */
export function formats(text, ...formats){
    return formats.map(formatKey => {
        const code = getCodeFrom(formatKey);
        return code ? sgrEscapeSequence(code) : null;
    }).filter(v=>v).join("") + text + reset_esc;
}

export function addFormats(newCodes){
    Object.assign(codes, newCodes);
}

/** 
 * @template {FormatName} K
 * @param {...K} fmtNames @returns {{[P in K]: P extends keyof typeof codes ? (text: string) => string : ((text: string) => string | undefined)}}
 */
export function singleFormatFunctionsFactory(...fmtNames){
    let result = {}
    if (fmtNames.length){
        for (const name of fmtNames){
            const code = codes[name];
            if (!code) continue;
            result[name] = (text) => formatCode(text, code);
        }
    } else {
        Object.entries(codes).forEach(([name, code]) => result[name] = (text) => formatCode(text, code));
    }
    return result;
}