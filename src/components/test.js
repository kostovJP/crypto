export function extendKey(curr_key, plen) {
    if(plen === 0 || curr_key.length > plen){ throw Error("invalid plaintext"); }
    if(curr_key.length === plen){ return curr_key; }
    let len = curr_key.length;
    let i = 0;
    while(curr_key.length !== plen){
        curr_key += curr_key[(i++) % len];
    }
    return curr_key;
}

export function encrypt(key, plaintext){
    let cipherstring = "";
    let a = "A";
    for(let i = 0; i < plaintext.length; i++){
        let k = key.charCodeAt(i) - a.charCodeAt(0);
        let p = plaintext.charCodeAt(i) - a.charCodeAt(0);
        let c = String.fromCharCode((p + k) % 26 + 65);
        cipherstring += c;
    }
    return cipherstring;
}

export function capitalize(text){
    let new_text = "";
    for(let i of text){
        new_text += i.toUpperCase();
    }
    return new_text;
}
