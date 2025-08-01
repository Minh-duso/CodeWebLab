app.component('product-display', {
    props:{
      premium: {
        type: Boolean,
        required: true
      }
    },
    template:
    `<div class="product-display">
        <div class="product-container">
          <div class="product-image">
            <img :class="{ 'out-of-stock-img': !inStock }" v-bind:src="image">
            <img v-bind:src="image">
          </div>
          <div class="product-info">
            <h1>{{ title }}</h1>
            <p> {{ sale}}</p>
            <p>Nguyen Bao Minh very like it</p>
            <p>I love fuzzy socks</p>
            <a :href="url">Made by Vue Mastery</a>

            <p v-if="inStock">In Stock</p>
            <p v-else>Out of Stock</p>

            <p>Shipping: {{ shipping }} </p>
               
            <product-details :details="details"></product-details>
            <p v-if="onSale">On Sale!</p>
            <ul>
              <li v-for="size in sizes">{{ size }}</li>
            </ul>
            <ul>
              <li v-for="detail in details">{{ detail }}</li>
            </ul>

            <div v-for="(variant, index) in variants "
            :key="variant.id" 
            @mouseover="updateVariant(index)"
            class="color-circle"
            :style="{ 'background-color': variant.color}">
           </div>

            <button class="button"
            :class="{ disabledButton: !inStock }"
            :disabled="!inStock" 
            v-on:click="addToCart">
            Add to Cart</button>
            <button class="button" v-on:click="removeFromCart">Remove Cart</button>
           
          </div>
        </div>
      </div>
    </div>`,
    data(){
    return{
        product: 'Socks',
        brand: 'Vue Mastery',
        selectedVariant: 0,
        details: ['50% cotton', '30% wool', '20% polyester'],
        variants: [
          { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
          { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 },
        ],
        onSale: true,
        sizes:[
          "small","medium","large"
        ]
    }
  },
  methods: {
          addToCart(){
            this.$emit('add-to-cart', this.variants[this.selectedVariant].id)
          },

          removeFromCart(){
            this.$emit('remove-from-cart',this.variants[this.selectedVariant].id )
          }

        },
        computed: {
          title(){
            return this.brand + ' ' + this.product
          },
          image(){
            return this.variants[this.selectedVariant].image
          },

          inStock(){
            return this.variants[this.selectedVariant].quantity
          },
          sale(){
            if (this.onSale){
              return this.brand + ' ' + this.product + ' ' +'is on sale.'
          }
          return ''
        },
        shipping(){
            if (this.premium) {
                return 'Free'
            }
            return 2.99
        }
      }
})