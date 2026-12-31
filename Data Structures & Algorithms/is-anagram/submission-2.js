class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let freq={};
        
        s=s.toLowerCase()
        t=t.toLowerCase()
      if(s.length !== t.length){
        return false;
      }
      for(let char of s){
        freq[char]=(freq[char] || 0)+1
        
      }
      for(let char of t){
        freq[char]=(freq[char] ||0)-1
      }
      for(let char in freq){
        if(freq[char] !== 0){
            return false
        }
      }
      return true


}
}
