class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buyingPrice = prices[0];
        let sellingPrice = 0;
        
        for (let currentPrice of prices) {

            if (currentPrice < buyingPrice) {
                buyingPrice = currentPrice;
            }

            let currentProfit = currentPrice - buyingPrice;

            if (currentProfit > sellingPrice) {
                sellingPrice = currentProfit;
            }
        }

        return sellingPrice;
    }
}
