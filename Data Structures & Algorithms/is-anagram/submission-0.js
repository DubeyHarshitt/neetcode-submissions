class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const map = new Map();
        if(s.length !== t.length) return false;
        // Puting in map
        for(let i=0; i<s.length; i++){
            let char = s[i];
            map.set(char, (map.get(char) || 0) + 1);
        }
        // comparing from map
         for(let i=0; i<s.length; i++){
            let char = t[i]
            if (!map.has(char) || map.get(char) === 0) {
                return false;
            }
             map.set(char, map.get(char) - 1);
            
         }
         return true
    }
}
