class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let result = ""
        let i = 0;

        while (i < word1.length && i < word2.length){
            result += word1[i];
            result += word2[i];
            i++;
        }
        result += word1.slice(i);
        result += word2.slice(i);

        return result;
    }
}
