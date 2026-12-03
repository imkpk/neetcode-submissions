class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const row = Array.from({ length: 9 }, () => new Set())
    const column = Array.from({ length: 9 }, () => new Set())
    const box = Array.from({ length: 9 }, () => new Set())
    

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const num = board[i][j];
            
            if (num === ".") continue;
            const boxIndex = Math.floor(i / 3) * 3 + Math.floor(j / 3);
            if (row[i].has(num) || column[j].has(num) || box[boxIndex].has(num)) {
                return false;
            }
            row[i].add(num);
            column[j].add(num);
            box[boxIndex].add(num);

        }
    }
    return true;
    }
}
