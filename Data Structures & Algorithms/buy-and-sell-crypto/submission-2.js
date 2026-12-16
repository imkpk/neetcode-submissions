class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = prices[0],
            maxPrice = 0;
        for (let price of prices) {
            if (price < minPrice) {
                minPrice = price;
            }
            let profit = price - minPrice;
            if (profit > maxPrice) {
                maxPrice = profit;
            }
        }

        return maxPrice;
    }
}
