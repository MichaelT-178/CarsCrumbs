import { createRouter, createWebHistory } from 'vue-router';

import Home from '../views/Home.vue';
import Order from '../views/Order.vue';
import Cart from '../views/Cart.vue';
import About from '../views/About.vue';
import Contact from '../views/Contact.vue';

//Item
import Item from '../views/Item.vue';

//SearchResults
import SearchResults from '../views/SearchResults.vue';

//Checkout
import Checkout from '../views/Checkout.vue';

//Write review
import WriteReview from '../views/WriteReview.vue';

// Account
import Account from '../views/Account/Account.vue';

// Payment 
import Payment from '../views/Payment.vue';

// Payment Success
import PaymentSuccess from '../views/PaymentSuccess.vue';

// Sign In
import SignIn from "../views/SignIn.vue";

// CreateAccount
import CreateAccount from '../views/CreateAccount.vue';

// apps.carscrumbs.com
import AppMain from '../views/Apps/Main.vue';

const hostname = window.location.hostname;

export const isAlternate = [
    'apps.carscrumbs.com',
    'apps.localhost'
].includes(hostname);


const mainRoutes = [
	{
		path: '/',
		component: Home
	},
	{
		path: '/order',
		component: Order
	},
	{
		path: '/cart',
		component: Cart
	},
	{
		path: '/about',
		component: About
	},
	{
		path: '/contact-us',
		component: Contact
	},
	{
		path: '/payment',
		component: Payment
	},
	{
		path: '/payment-success',
		name: 'PaymentSuccess',
		component: PaymentSuccess
	},
	{
		path: '/sign-in',
		component: SignIn
	},
	{
		path: '/create-account',
		component: CreateAccount
	},
	{
		path: '/item/:ItemName',
		name: 'ItemView',
		component: Item,
		props: true
  },
	{
		path: '/results',
		name: 'SearchResults',
		component: SearchResults,
		props: (route) => ({ searchQuery: route.query.search_query })
	},
	{
		path: '/cart/checkout',
		component: Checkout
	},
	{
		path: '/write-review',
		name: 'WriteReview',
		component: WriteReview,
		props: (route) => ({ itemName: route.query.itemName })
	},
	{
		path: '/account',
		name: 'AccountView',
		component: Account,
		props: (route) => ({ tab: route.query.tab })
	},
]

const appRoutes = [
	{
		path: '/:pathMatch(.*)*',
		redirect: '/'
	},
	{
		// With a slug (e.g. /daisy-disk), that app opens in a modal over the list
		path: '/:slug?',
		name: 'Apps',
		component: AppMain
	},
]

const router = createRouter({
	history: createWebHistory('/'),
	routes: isAlternate ? appRoutes : mainRoutes
});

export default router;