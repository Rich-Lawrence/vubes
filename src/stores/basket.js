import { defineStore } from "pinia"

export const useBasketStore = defineStore('basket', {
    state: () => ({
        items: []
    }),

    getters: {
        totalItems: (state) =>
            state.items.reduce((sum, item) => sum + item.quantity, 0),

        totalPrice: (state) =>
            state.items.reduce((sum, item) => sum + item.product.sell_price * item.quantity, 0)
    },

    actions: {
        addToBasket(product) {
            console.log(1)
            const existing = this.items.find(item => item.product.id === product.id)

            if(existing){
                existing.quantity++
            } else {
                this.items.push({ product, quantity: 1})
            }
        },

        removeFromBasket(productId){
            const index = this.items.findIndex(item => item.product.id === productId)
            if (index === -1) return

            if (this.items[index].quantity > 1) {
                this.items[index].quantity--   // just subtract one
            } else {
                this.items.splice(index, 1)    // remove the item entirely if quantity is 1
            }
        },

        clearBasket() {
            this.items = []
        }
    }
})