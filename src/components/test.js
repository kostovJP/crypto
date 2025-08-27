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

// const key = "hell";
// const new_key = extendKey(key, 15);
// console.log(new_key);
