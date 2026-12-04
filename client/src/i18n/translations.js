// UI text in English, Tamil, Telugu and Hindi.
// Native speakers should review the Tamil, Telugu and Hindi text before launch.

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ta', label: 'தமிழ்', short: 'TA' },
  { code: 'te', label: 'తెలుగు', short: 'TE' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' }
];

export const translations = {
  en: {
    tagline: 'Innovation starts here',
    shippingPolicy: 'Free shipping above ₹{threshold} | ₹{fee} shipping below ₹{threshold}',
    closeIngredient: 'Close',
    nature: { title: 'Goodness of Nature', body: 'From hibiscus petals to fenugreek seeds, discover the thirteen herbs that go into Keshdharshni hair oil.', previous: 'Previous slide', next: 'Next slide', pagesLabel: 'Ingredient pages', pageOf: 'Page {page} of {total}' },
    ingredientGroups: { hair: 'Hair oil', roll: 'Roll-on' },
    nav: { home: 'Home', offers: 'Offers', shop: 'Order', ingredients: 'Ingredients', about: 'About', contact: 'Contact', cart: 'Cart' },
    header: {
      mainNav: 'Main',
      language: 'Language',
      menu: 'Menu',
      ownerLoginTitle: 'Owner / Admin login',
      ownerLogin: 'Owner login',
      ownerLoginDesc: 'Open the admin dashboard',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      search: 'Search',
      searchPlaceholder: 'Search products…',
      searchHint: 'Type a product name, concern or benefit.',
      searchEmpty: 'No products match “{q}”.',
      closeSearch: 'Close search',
      adminLogin: 'Admin login'
    },
    offer: { banner: 'First order offer: every product just ₹{offer} (MRP ₹{price})', short: 'First order ₹{offer}' },
    seasonal: {
      label: 'Limited time', title: 'Seasonal offers',
      intro: 'Special deals for the season — visit us before they are gone.',
      empty: 'No seasonal offers right now — check back soon!',
      valid: 'Offer period'
    },
    hero: {
      products: 'Herbal products',
      ingredients: 'Herbal ingredients',
      eyebrow: 'Pure herbs. Honest care. Visible results.',
      positioning: 'Where ancient herbs meet modern care.',
      title: 'Where Nature Begins,',
      accent: 'Wellness Follows.',
      cta: 'Shop now',
      scrollDown: 'Scroll down'
    },
    home: {
      productsTitle: 'Our Products',
      whyTitle: 'Why Mahadharshni Herblab',
      whyEyebrow: 'Simple, by design',
      whyIntro: 'No long ingredient lists to decode, no guessing what you\'re putting on your skin. Just herbs you can name, batches small enough to check by hand, and a checkout you can trust.',
      why: [
        { t: 'Rooted in Nature', d: 'Made from pure herbs and plant extracts, kept close to nature, with no mineral oil or harsh chemicals.' },
        { t: 'Made for Everyday Life', d: 'Light, easy to use and simple to fit into your daily routine. Gentle care you can use every day.' },
        { t: 'Tradition in Every Drop', d: 'Inspired by home remedies trusted for generations, brought to you in a clean, modern bottle.' },
        { t: 'Care All the Way to You', d: 'Safe UPI, card and net-banking payments, with live tracking and support to your door.' }
      ]
    },
    product: {
      mrp: 'MRP', offer: 'Offer price', addToCart: 'Add to cart', added: 'Added!',
      buyNow: 'Buy now', viewDetails: 'View details', size: 'Size', howToUse: 'How to use',
      benefits: 'Benefits', ingredients: 'Key ingredients', inclTax: 'Inclusive of all taxes', outOfStock: 'Out of stock',
      qty: 'Quantity', notFound: 'Product not found', backToShop: 'Back to shop', caution: 'Caution', photo: 'Photo', video: 'Video',
      share: 'Share', linkCopied: 'Link copied', details: 'Product Details',
      customersViewed: 'Customers also viewed', ratingsReviews: 'Ratings & Reviews', noReviews: 'No reviews yet for this product.',
      basedOnReviews: 'Based on {count} reviews', beFirstReview: 'Be the first to rate and review {name}.',
      writeReview: 'Write a review', loginToReview: 'Log in to add a rating and review.',
      reviewPlaceholder: 'How was your {name} experience?', postReview: 'Post review', posting: 'Posting…', yourReview: 'Your review',
      verifiedBuyer: 'Verified buyer', yourName: 'Your name', anonymous: 'Anonymous',
      tapToRate: 'Tap the stars to rate, then write your review.',
      reviewThanks: 'Thanks! Your review is showing above.',
      pickStars: 'Please tap a star rating first.',
      writeSomething: 'Please write a few words about the product.'
    },
    cart: {
      invalidItems: 'Remove unavailable items to continue. Prices for available items are shown above.',
      priceRetryHint: 'Unable to reach the pricing service. Please retry.',
      title: 'Your cart', empty: 'Your cart is empty.', continue: 'Continue shopping',
      remove: 'Remove', subtotal: 'Subtotal', mrpTotal: 'MRP total', discount: 'First order discount',
      shipping: 'Shipping', free: 'Free', total: 'Total', checkout: 'Proceed to checkout',
      checkoutSoon: 'Checkout with OTP login and Razorpay payment is coming next.',
      pincode: 'PIN code',
      house: 'House no. / tower / block',
      street: 'Building, street name, locality',
      town: 'Locality / town',
      city: 'City / district',
      state: 'State',
      toPayment: 'Continue to payment',
      priceDetails: 'Price details',
      address: 'Delivery address',
      review: 'Review order total',
      firstOrderEstimate: 'First-order estimate. Eligibility is checked at checkout.',
      editDetails: 'Edit details',
      razorpay: 'Razorpay · Coming soon',
      seasonalDiscount: 'Seasonal discount',
      unavailable: 'Cart pricing is currently unavailable.',
      loading: 'Calculating…'
    },
    about: {
      title: 'About us',
      body: 'Traditional herbal wisdom for everyday care of your hair, skin and tired muscles.'
    },
    reach: {
      title: "Ready to feel better, Naturally?",
      intro: "Call, WhatsApp or email us for help with products and orders.",
      call: "Call",
      whatsapp: "WhatsApp us",
      email: "Email us",
      follow: "Follow us on Instagram", instagram: "Instagram",
      explore: "Explore",
      top: "Back to top",
      credit: "Designed & developed by",
      websiteInvite: "Want a website like this? Tap {brand} to visit.",
      support: "Support: {hours} · Complaints, feedback and suggestions:"
    },
    contact: {
      title: 'Contact us', name: 'Your name', phone: 'Mobile number', email: 'Email (optional)',
      message: 'Message', send: 'Send message', sent: 'Thank you! We will get back to you soon.',
      error: 'Could not send. Please try again.'
    },
    footer: {
      rights: 'All rights reserved.',
      disclaimer: 'These products are herbal preparations. Results may vary. Not intended to diagnose, treat or cure any disease. Consult a doctor if symptoms persist.',
      customerCare: 'Customer care',
      policiesLabel: 'Store policies',
      aboutUs: 'About Us',
      contactUs: 'Contact Us',
      shop: 'Shop',
      shopDetails: 'Product details and pricing'
    },
    fx: {
      firstOrder: 'First order',
      onFirstOrder: 'on your first order',
      offerTitle: '{off}% off', every: 'Every product', from: 'from', only: '', cta: 'Shop now', off: 'OFF',
      welcomeTitle: 'Welcome to Mahadharshni Herblab',
      welcomeBody: 'Great offers on every product — from ₹{offer}, with up to {off}% off.',
      welcomeCta: 'Grab the offer', welcomeLater: 'Maybe later',
      added: '{name} added to cart', viewCart: 'View cart', logoHint: 'Tap the logo', close: 'Close'
    },
    checkoutSteps: { label: 'Checkout progress', bag: 'Bag', address: 'Address', payment: 'Payment', backToBag: 'Back to bag' },
    payment: {
      title: 'Payment',
      awaiting: 'Payment is awaiting confirmation. Please check payment status shortly.',
      testDesc: 'TEST PAYMENT - no real money',
      orderDesc: 'Herbal products order',
      confirming: 'Confirming payment. Please keep this page open.',
      checkAgainHint: 'Use the button below to check again; do not make a second payment.',
      closed: 'Checkout closed. No payment has been confirmed. You can check its status or try again.',
      failed: 'Payment failed. Please try again.',
      testSuccessTitle: 'Test payment successful',
      successTitle: 'Payment successful',
      testSuccessBody: 'This was a test transaction. No real money was collected and this is not a fulfilment order.',
      successBody: 'Thank you. Your payment has been verified and your order is confirmed.',
      orderRef: 'Order reference:',
      paymentRef: 'Payment reference:',
      continueShopping: 'Continue shopping',
      processing: 'Processing…',
      checkRetry: 'Check payment / retry',
      payNow: 'Pay securely with Razorpay'
    },
    policyPage: {
      eyebrow: 'Mahadharshni Herblab · Customer care',
      navLabel: 'Customer information',
      contactHeading: 'Contact us',
      contactBody: 'For complaints, feedback, suggestions or questions about your order, contact us. Support is available {hours}.',
      items: {
        'privacy-policy': {
          title: 'Privacy Policy',
          sections: [
            ['Information we collect', 'When you contact us or submit checkout details, we collect the information you provide, such as your name, phone number, delivery address, enquiry and order details.'],
            ['How we use information', 'We use this information to respond to enquiries, calculate order eligibility, arrange delivery and provide order support. Delivery details may be shared with the delivery provider for fulfilment. Our store uses hosting and data services to operate the website and store order records.'],
            ['Browser storage', 'The website uses browser storage to remember your cart and preferences. You can clear this data in your browser settings.'],
            ['Privacy enquiries', 'Contact us to ask about your information or request a correction or deletion. We will review your request, including any records needed for ongoing orders or applicable record-keeping requirements.']
          ]
        },
        'terms-and-conditions': {
          title: 'Terms & Conditions',
          sections: [
            ['Shopping with us', 'These terms describe shopping with Mahadharshni Herblab. Please review the product information, quantity, delivery address and final price before proceeding with an order.'],
            ['Products and pricing', 'Product pages show product details, sizes and prices in Indian rupees. Applicable discounts and shipping charges are shown in the cart and checkout. Availability and offers may change; the final order summary shows the amount for your order.'],
            ['Checkout and payment', 'Submitting an address creates a pending checkout; it does not by itself confirm payment. Check your payment status and contact us if a payment is debited without confirmation before attempting another payment.'],
            ['Product use', 'Read the product label and directions before use. Contact us with product questions before ordering. Website information does not replace individual advice from a qualified healthcare professional.'],
            ['Order support', 'Our Shipping Policy and Cancellation & Refund Policy explain how to contact us about delivery, cancellation and order issues.']
          ]
        },
        'shipping-policy': {
          title: 'Shipping Policy',
          sections: [
            ['Shipping within India', 'Free shipping above ₹1,000 | ₹80 shipping below ₹1,000'],
            ['Delivery areas', 'We deliver only within India. International shipping is not available. Please provide an Indian delivery address, a valid PIN code and a reachable phone number.'],
            ['How shipping is calculated', 'Shipping is calculated on the merchandise subtotal after discounts. At exactly ₹1,000, the shipping charge is ₹80. Your checkout summary displays the applicable charge before payment.'],
            ['Delivery address', 'Please provide a complete address, correct PIN code and reachable phone number. Contact us promptly if an address needs correction.'],
            ['Dispatch and delivery', 'Orders are dispatched within 2 business days after order confirmation. Delivery within India is expected within 7 business days after dispatch. If there is a delay, please contact us with your order reference.'],
            ['Delayed or damaged deliveries', 'For a delivery delay, missing parcel or damage, contact us with your order reference and relevant details so we can investigate.']
          ]
        },
        'cancellation-refund-policy': {
          title: 'Cancellation & Refund Policy',
          sections: [
            ['Requesting cancellation', 'You may cancel an order before it is dispatched, without cancellation charges. Contact us with your order reference as soon as possible. Once dispatched, an order cannot be cancelled; eligible product issues are handled under the return policy below.'],
            ['Damaged, leaking or incorrect products', 'Report a damaged, leaking or wrong product within 10 business days after delivery. Attach photographs and your order reference when contacting us. Keep the product and packaging while we review your request.'],
            ['Returns and eligibility', 'Returns or replacements are accepted for damaged, leaking or wrong products. Change-of-mind returns and opened or used products are not accepted. Always contact us before returning a product so we can confirm eligibility and return instructions.'],
            ['Refunds', 'Approved refunds are processed within 30 business days of approval to the original payment method. Contact us with your order reference if you need an update on your refund.']
          ]
        }
      }
    },
    skip: 'Skip'
  },

  ta: {
    tagline: 'புதுமை இங்கே தொடங்குகிறது',
    shippingPolicy: '₹{threshold}க்கு மேல் இலவச டெலிவரி. ₹{threshold} வரை டெலிவரி கட்டணம் ₹{fee}.',
    closeIngredient: 'மூடு',
    nature: { title: 'இயற்கையின் நன்மை', body: 'செம்பருத்தி இதழ்கள் முதல் வெந்தயம் வரை கேஷ்தர்ஷ்னி கூந்தல் எண்ணெயில் உள்ள பதின்மூன்று மூலிகைகளை அறியுங்கள்.', previous: 'முந்தைய பக்கம்', next: 'அடுத்த பக்கம்', pagesLabel: 'மூலப்பொருள் பக்கங்கள்', pageOf: 'பக்கம் {page} / {total}' },
    ingredientGroups: { hair: 'கூந்தல் எண்ணெய்', roll: 'ரோல்-ஆன்' },
    nav: { home: 'முகப்பு', offers: 'சலுகைகள்', shop: 'ஆர்டர்', ingredients: 'மூலப்பொருட்கள்', about: 'எங்களைப் பற்றி', contact: 'தொடர்பு', cart: 'கூடை' },
    header: {
      mainNav: 'முதன்மை',
      language: 'மொழி',
      menu: 'பட்டியல்',
      ownerLoginTitle: 'உரிமையாளர் / நிர்வாகி உள்நுழைவு',
      ownerLogin: 'உரிமையாளர் உள்நுழைவு',
      ownerLoginDesc: 'நிர்வாகப் பலகையைத் திறக்கவும்',
      lightMode: 'ஒளி பயன்முறை',
      darkMode: 'இருள் பயன்முறை',
      switchToLight: 'ஒளி பயன்முறைக்கு மாறவும்',
      switchToDark: 'இருள் பயன்முறைக்கு மாறவும்',
      search: 'தேடு',
      searchPlaceholder: 'தயாரிப்புகளைத் தேடுங்கள்…',
      searchHint: 'தயாரிப்பு பெயர், பிரச்சனை அல்லது பயனைத் தட்டச்சு செய்யுங்கள்.',
      searchEmpty: '“{q}” உடன் பொருந்தும் தயாரிப்புகள் இல்லை.',
      closeSearch: 'தேடலை மூடு',
      adminLogin: 'நிர்வாகி உள்நுழைவு'
    },
    offer: { banner: 'முதல் ஆர்டர் சலுகை: ஒவ்வொரு பொருளும் ₹{offer} மட்டுமே (MRP ₹{price})', short: 'முதல் ஆர்டர் ₹{offer}' },
    seasonal: {
      label: 'வரையறுக்கப்பட்ட நேரம்', title: 'பருவகால சலுகைகள்',
      intro: 'பருவத்திற்கான சிறப்பு சலுகைகள் — முடிவதற்குள் வாருங்கள்.',
      empty: 'இப்போது பருவகால சலுகைகள் இல்லை — விரைவில் மீண்டும் பாருங்கள்!',
      valid: 'சலுகை காலம்'
    },
    hero: {
      products: 'மூலிகைத் தயாரிப்புகள்',
      ingredients: 'மூலிகைப் பொருட்கள்',
      eyebrow: 'தூய மூலிகைகள். நேர்மையான பராமரிப்பு. கண்கூடான பலன்கள்.',
      positioning: 'பாரம்பரிய மூலிகைகளும் நவீன பராமரிப்பும் சந்திக்கும் இடம்.',
      title: 'இயற்கை தொடங்கும் இடத்தில்,',
      accent: 'நலம் தொடரும்.',
      cta: 'இப்போதே வாங்குங்கள்',
      scrollDown: 'கீழே செல்லவும்'
    },
    home: {
      productsTitle: 'எங்கள் தயாரிப்புகள்',
      whyTitle: 'ஏன் மகாதர்ஷ்னி ஹெர்ப்லேப்?',
      whyEyebrow: 'எளிமையான வடிவமைப்பு',
      whyIntro: 'புரியாத நீண்ட மூலப்பொருள் பட்டியல்கள் இல்லை, உங்கள் சருமத்தில் என்ன பூசுகிறீர்கள் என்ற சந்தேகமும் இல்லை. பெயர் சொல்லக்கூடிய மூலிகைகள், கையால் சரிபார்க்கக்கூடிய சிறிய தொகுப்புகள், நீங்கள் நம்பக்கூடிய செக்அவுட் மட்டுமே.',
      why: [
        { t: 'இயற்கையில் வேரூன்றியது', d: 'தூய மூலிகைகள் மற்றும் தாவரச் சாறுகளால் தயாரிக்கப்பட்டது; கவனமாகத் தேர்ந்தெடுத்து, இயற்கை வடிவிலேயே பாதுகாக்கப்பட்டது. மினரல் ஆயில் இல்லை, கடுமையான ரசாயனங்கள் இல்லை.' },
        { t: 'அன்றாட வாழ்க்கைக்காக', d: 'லேசானது, பயன்படுத்த எளிதானது, உங்கள் தினசரி வழக்கத்தில் எளிதில் பொருந்தும். ஒவ்வொரு நாளும் பயன்படுத்தக்கூடிய மென்மையான பராமரிப்பு.' },
        { t: 'ஒவ்வொரு துளியிலும் பாரம்பரியம்', d: 'தலைமுறைகளாக நம்பப்பட்ட வீட்டு வைத்திய முறைகளால் ஈர்க்கப்பட்டு, சுத்தமான நவீன புட்டியில் உங்களுக்காக.' },
        { t: 'உங்கள் வாசல் வரை அக்கறை', d: 'பாதுகாப்பான UPI, கார்டு, நெட் பேங்கிங் கட்டணம், நேரடி ஆர்டர் கண்காணிப்பு, உதவத் தயாரான நிஜ மனிதர்கள் — செக்அவுட் முதல் உங்கள் வாசல் வரை.' }
      ]
    },
    product: {
      mrp: 'MRP', offer: 'சலுகை விலை', addToCart: 'கூடையில் சேர்', added: 'சேர்க்கப்பட்டது!',
      buyNow: 'இப்போது வாங்கு', viewDetails: 'விவரங்கள்', size: 'அளவு', howToUse: 'பயன்படுத்தும் முறை',
      benefits: 'நன்மைகள்', ingredients: 'முக்கிய மூலப்பொருட்கள்', inclTax: 'அனைத்து வரிகளும் உட்பட', outOfStock: 'கையிருப்பில் இல்லை',
      qty: 'எண்ணிக்கை', notFound: 'பொருள் கிடைக்கவில்லை', backToShop: 'கடைக்குத் திரும்பு', caution: 'எச்சரிக்கை', photo: 'புகைப்படம்', video: 'வீடியோ',
      share: 'பகிர்', linkCopied: 'இணைப்பு நகலெடுக்கப்பட்டது', details: 'பொருள் விவரங்கள்',
      customersViewed: 'வாடிக்கையாளர்கள் இதையும் பார்த்தனர்', ratingsReviews: 'மதிப்பீடுகள் & விமர்சனங்கள்', noReviews: 'இந்தப் பொருளுக்கு இதுவரை மதிப்புரைகள் இல்லை.',
      basedOnReviews: '{count} மதிப்புரைகளின் அடிப்படையில்', beFirstReview: '{name} பொருளை முதலில் மதிப்பிட்டு விமர்சிக்கவும்.',
      writeReview: 'விமர்சனம் எழுதுங்கள்', loginToReview: 'மதிப்பீடு மற்றும் விமர்சனம் சேர்க்க உள்நுழையவும்.',
      reviewPlaceholder: '{name} பொருள் உங்களுக்கு எப்படி இருந்தது?', postReview: 'விமர்சனத்தை பதிவிடு', posting: 'பதிவிடுகிறது…', yourReview: 'உங்கள் விமர்சனம்',
      verifiedBuyer: 'சரிபார்க்கப்பட்ட வாடிக்கையாளர்', yourName: 'உங்கள் பெயர்', anonymous: 'பெயர் தெரியாதவர்',
      tapToRate: 'மதிப்பிட நட்சத்திரங்களைத் தட்டி, பின்னர் உங்கள் மதிப்புரையை எழுதுங்கள்.',
      reviewThanks: 'நன்றி! உங்கள் மதிப்புரை மேலே காட்டப்படுகிறது.',
      pickStars: 'முதலில் ஒரு நட்சத்திர மதிப்பீட்டைத் தட்டவும்.',
      writeSomething: 'பொருளைப் பற்றி சில வார்த்தைகள் எழுதுங்கள்.'
    },
    cart: {
      invalidItems: 'தொடர, கிடைக்காத பொருட்களை அகற்றவும். கிடைக்கும் பொருட்களின் விலைகள் மேலே உள்ளன.',
      priceRetryHint: 'விலை சேவையை அணுக முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      title: 'உங்கள் கூடை', empty: 'உங்கள் கூடை காலியாக உள்ளது.', continue: 'தொடர்ந்து வாங்குங்கள்',
      remove: 'நீக்கு', subtotal: 'கூட்டுத்தொகை', mrpTotal: 'MRP மொத்தம்', discount: 'முதல் ஆர்டர் தள்ளுபடி',
      shipping: 'டெலிவரி', free: 'இலவசம்', total: 'மொத்தம்', checkout: 'செக்அவுட் செய்',
      checkoutSoon: 'OTP உள்நுழைவு மற்றும் Razorpay கட்டணத்துடன் செக்அவுட் விரைவில் வருகிறது.',
      pincode: 'அஞ்சல் குறியீடு',
      house: 'வீட்டு எண் / டவர் / பிளாக்',
      street: 'கட்டிடம், தெரு, பகுதி',
      town: 'பகுதி / ஊர்',
      city: 'நகரம் / மாவட்டம்',
      state: 'மாநிலம்',
      toPayment: 'பணம் செலுத்த தொடரவும்',
      priceDetails: 'விலை விவரங்கள்',
      address: 'விநியோக முகவரி',
      review: 'ஆர்டர் மொத்தத்தைப் பார்க்க',
      firstOrderEstimate: 'முதல் ஆர்டருக்கான மதிப்பீடு. தகுதி செக்அவுட்டில் சரிபார்க்கப்படும்.',
      editDetails: 'விவரங்களை மாற்ற',
      razorpay: 'Razorpay · விரைவில்',
      seasonalDiscount: 'பருவகாலத் தள்ளுபடி',
      unavailable: 'தற்போது விலையைக் கணக்கிட முடியவில்லை.',
      loading: 'கணக்கிடப்படுகிறது…'
    },
    about: {
      title: 'எங்களைப் பற்றி',
      body: 'உங்கள் கூந்தல், சருமம் மற்றும் சோர்ந்த தசைகளின் அன்றாடப் பராமரிப்புக்கு பாரம்பரிய மூலிகை ஞானம்.'
    },
    reach: {
      title: "இயற்கையாக நலமாக உணரத் தயாரா?",
      intro: "தயாரிப்புகள் மற்றும் ஆர்டர்கள் பற்றி தொலைபேசி, வாட்ஸ்அப் அல்லது மின்னஞ்சலில் தொடர்பு கொள்ளுங்கள்.",
      call: "அழைக்க",
      whatsapp: "வாட்ஸ்அப்",
      email: "மின்னஞ்சல்",
      follow: "இன்ஸ்டாகிராமில் பின்தொடருங்கள்", instagram: "இன்ஸ்டாகிராம்",
      explore: "பார்வையிட",
      top: "மேலே செல்ல",
      credit: "வடிவமைத்து உருவாக்கியவர்கள்",
      websiteInvite: "இது போன்ற இணையதளம் வேண்டுமா? {brand} தளத்திற்குச் செல்ல இங்கே தட்டவும்.",
      support: "ஆதரவு: {hours} · புகார்கள், கருத்துகள் மற்றும் ஆலோசனைகள்:"
    },
    contact: {
      title: 'தொடர்பு கொள்ள', name: 'உங்கள் பெயர்', phone: 'மொபைல் எண்', email: 'மின்னஞ்சல் (விருப்பம்)',
      message: 'செய்தி', send: 'அனுப்பு', sent: 'நன்றி! விரைவில் உங்களைத் தொடர்பு கொள்வோம்.',
      error: 'அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
    },
    footer: {
      rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      disclaimer: 'இவை மூலிகைத் தயாரிப்புகள். பலன்கள் நபருக்கு நபர் மாறுபடலாம். அறிகுறிகள் தொடர்ந்தால் மருத்துவரை அணுகவும்.',
      customerCare: 'வாடிக்கையாளர் சேவை',
      policiesLabel: 'கடை கொள்கைகள்',
      aboutUs: 'எங்களைப் பற்றி',
      contactUs: 'தொடர்பு கொள்ள',
      shop: 'கடை',
      shopDetails: 'தயாரிப்பு விவரங்கள் & விலை'
    },
    fx: {
      firstOrder: 'முதல் ஆர்டர்',
      onFirstOrder: 'உங்கள் முதல் ஆர்டருக்கு',
      offerTitle: '{off}% தள்ளுபடி', every: 'ஒவ்வொரு பொருளும்', from: 'முதல்', only: 'மட்டுமே', cta: 'இப்போதே வாங்குங்கள்', off: 'தள்ளுபடி',
      welcomeTitle: 'Mahadharshni Herblab-க்கு வரவேற்கிறோம்',
      welcomeBody: 'ஒவ்வொரு பொருளுக்கும் சிறந்த சலுகை — ₹{offer} முதல், {off}% வரை தள்ளுபடி.',
      welcomeCta: 'சலுகையைப் பெறுங்கள்', welcomeLater: 'பிறகு பார்க்கலாம்',
      added: '{name} கூடையில் சேர்க்கப்பட்டது', viewCart: 'கூடையைப் பார்க்க', logoHint: 'லோகோவைத் தொடுங்கள்', close: 'மூடு'
    },
    checkoutSteps: { label: 'வாங்கும் படிகள்', bag: 'பை', address: 'முகவரி', payment: 'கட்டணம்', backToBag: 'பைக்குத் திரும்பு' },
    payment: {
      title: 'கட்டணம்',
      awaiting: 'கட்டணம் உறுதிப்படுத்தப்பட உள்ளது. சிறிது நேரத்தில் கட்டண நிலையைச் சரிபார்க்கவும்.',
      testDesc: 'சோதனைக் கட்டணம் - உண்மையான பணம் இல்லை',
      orderDesc: 'மூலிகைத் தயாரிப்புகள் ஆர்டர்',
      confirming: 'கட்டணம் உறுதி செய்யப்படுகிறது. தயவுசெய்து இந்தப் பக்கத்தைத் திறந்தே வைத்திருக்கவும்.',
      checkAgainHint: 'மீண்டும் சரிபார்க்க கீழே உள்ள பொத்தானைப் பயன்படுத்தவும்; இரண்டாவது முறை பணம் செலுத்த வேண்டாம்.',
      closed: 'செக்அவுட் மூடப்பட்டது. எந்தக் கட்டணமும் உறுதி செய்யப்படவில்லை. நிலையைச் சரிபார்க்கலாம் அல்லது மீண்டும் முயற்சிக்கலாம்.',
      failed: 'கட்டணம் தோல்வியடைந்தது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
      testSuccessTitle: 'சோதனைக் கட்டணம் வெற்றி',
      successTitle: 'கட்டணம் வெற்றி',
      testSuccessBody: 'இது ஒரு சோதனைப் பரிவர்த்தனை. உண்மையான பணம் எதுவும் வசூலிக்கப்படவில்லை, இது டெலிவரி ஆர்டர் அல்ல.',
      successBody: 'நன்றி. உங்கள் கட்டணம் சரிபார்க்கப்பட்டு ஆர்டர் உறுதி செய்யப்பட்டது.',
      orderRef: 'ஆர்டர் எண்:',
      paymentRef: 'கட்டண எண்:',
      continueShopping: 'தொடர்ந்து வாங்குங்கள்',
      processing: 'செயலாக்கப்படுகிறது…',
      checkRetry: 'கட்டணத்தைச் சரிபார் / மீண்டும் முயற்சி',
      payNow: 'Razorpay மூலம் பாதுகாப்பாகப் பணம் செலுத்துங்கள்'
    },
    policyPage: {
      eyebrow: 'Mahadharshni Herblab · வாடிக்கையாளர் சேவை',
      navLabel: 'வாடிக்கையாளர் தகவல்',
      contactHeading: 'தொடர்பு கொள்ள',
      contactBody: 'புகார்கள், கருத்துகள், ஆலோசனைகள் அல்லது உங்கள் ஆர்டர் பற்றிய கேள்விகளுக்கு எங்களைத் தொடர்பு கொள்ளவும். ஆதரவு நேரம்: {hours}.',
      items: {
        'privacy-policy': {
          title: 'தனியுரிமைக் கொள்கை',
          sections: [
            ['நாங்கள் சேகரிக்கும் தகவல்கள்', 'நீங்கள் எங்களைத் தொடர்பு கொள்ளும்போதோ செக்அவுட் விவரங்களைச் சமர்ப்பிக்கும்போதோ, உங்கள் பெயர், தொலைபேசி எண், விநியோக முகவரி, விசாரணை மற்றும் ஆர்டர் விவரங்கள் போன்ற தகவல்களைச் சேகரிக்கிறோம்.'],
            ['தகவல்களைப் பயன்படுத்தும் விதம்', 'விசாரணைகளுக்குப் பதிலளிக்கவும், ஆர்டர் தகுதியைக் கணக்கிடவும், டெலிவரியை ஏற்பாடு செய்யவும், ஆர்டர் ஆதரவு வழங்கவும் இத்தகவல்களைப் பயன்படுத்துகிறோம். டெலிவரி செய்ய விநியோக நிறுவனத்துடன் முகவரி விவரங்கள் பகிரப்படலாம்.'],
            ['உலாவி சேமிப்பகம்', 'உங்கள் கூடை மற்றும் விருப்பங்களை நினைவில் கொள்ள இணையதளம் உலாவி சேமிப்பகத்தைப் பயன்படுத்துகிறது. உலாவி அமைப்புகளில் இவற்றை நீக்கலாம்.'],
            ['தனியுரிமை விசாரணைகள்', 'உங்கள் தகவல்களைப் பற்றி அறியவோ திருத்தவோ நீக்கவோ எங்களைத் தொடர்பு கொள்ளவும்.']
          ]
        },
        'terms-and-conditions': {
          title: 'விதிமுறைகள் & நிபந்தனைகள்',
          sections: [
            ['எங்களிடம் வாங்குதல்', 'இவ்விதிமுறைகள் Mahadharshni Herblab உடன் வாங்குவதை விளக்குகின்றன. ஆர்டர் செய்வதற்கு முன் பொருள் விவரம், எண்ணிக்கை, முகவரி மற்றும் இறுதி விலையைச் சரிபார்க்கவும்.'],
            ['பொருட்கள் மற்றும் விலை', 'பொருள் பக்கங்களில் விவரங்கள், அளவுகள் மற்றும் இந்திய ரூபாயில் விலைகள் காட்டப்படுகின்றன. தள்ளுபடிகள் மற்றும் டெலிவரி கட்டணங்கள் கூடையில் காட்டப்படும்.'],
            ['செக்அவுட் மற்றும் கட்டணம்', 'முகவரியைச் சமர்ப்பிப்பது நிலுவையிலுள்ள செக்அவுட்டை உருவாக்கும்; அது தானாகக் கட்டணத்தை உறுதி செய்யாது. பணம் கழிக்கப்பட்டிருந்தால் மீண்டும் செலுத்தும் முன் நிலையைச் சரிபார்க்கவும்.'],
            ['பொருள் பயன்பாடு', 'பயன்படுத்தும் முன் லேபிள் மற்றும் வழிமுறைகளைப் படிக்கவும். இணையதளத் தகவல் தகுதிவாய்ந்த மருத்துவரின் ஆலோசனைக்கு மாற்றாகாது.'],
            ['ஆர்டர் ஆதரவு', 'டெலிவரி, ரத்துசெய்தல் மற்றும் ஆர்டர் சிக்கல்களுக்கு எங்கள் கப்பல் கொள்கை மற்றும் ரத்து & பணத்தைத் திரும்பப் பெறும் கொள்கையைப் பார்க்கவும்.']
          ]
        },
        'shipping-policy': {
          title: 'டெலிவரி கொள்கை',
          sections: [
            ['இந்தியாவிற்குள் டெலிவரி', '₹1,000க்கு மேல் இலவச டெலிவரி | ₹1,000 வரை ₹80 டெலிவரி கட்டணம்.'],
            ['விநியோகப் பகுதிகள்', 'இந்தியாவிற்குள் மட்டுமே டெலிவரி செய்கிறோம். சரியான இந்திய முகவரி, அஞ்சல் குறியீடு மற்றும் தொடர்பு எண்ணை வழங்கவும்.'],
            ['டெலிவரி கட்டணம் கணக்கீடு', 'தள்ளுபடிக்குப் பிறகான பொருள் மொத்தத் தொகையின் அடிப்படையில் கட்டணம் கணக்கிடப்படும். சரியாக ₹1,000 எனில் கட்டணம் ₹80 ஆகும்.'],
            ['விநியோக முகவரி', 'முழுமையான முகவரி மற்றும் சரியான அஞ்சல் குறியீட்டை வழங்கவும். மாற்றம் தேவைப்பட்டால் உடனே தொடர்பு கொள்ளவும்.'],
            ['அனுப்புதல் மற்றும் டெலிவரி', 'ஆர்டர் உறுதி செய்யப்பட்ட 2 வேலை நாட்களுக்குள் அனுப்பப்படும். 7 வேலை நாட்களுக்குள் டெலிவரி எதிர்பார்க்கப்படுகிறது.'],
            ['தாமதம் அல்லது சேதம்', 'டெலிவரி தாமதம், காணாமல் போன பார்சல் அல்லது சேதத்திற்கு ஆர்டர் எண்ணுடன் தொடர்பு கொள்ளவும்.']
          ]
        },
        'cancellation-refund-policy': {
          title: 'ரத்து & பணத்தைத் திரும்பப் பெறும் கொள்கை',
          sections: [
            ['ரத்து கோரிக்கை', 'பொருள் அனுப்பப்படும் முன் எந்தக் கட்டணமும் இன்றி ஆர்டரை ரத்து செய்யலாம். அனுப்பப்பட்ட பிறகு ரத்து செய்ய முடியாது.'],
            ['சேதமடைந்த அல்லது தவறான பொருள்', 'டெலிவரிக்குப் பிறகு 10 வேலை நாட்களுக்குள் புகைப்படங்கள் மற்றும் ஆர்டர் எண்ணுடன் புகாரளிக்கவும்.'],
            ['திரும்பப் பெறுதல் மற்றும் தகுதி', 'சேதமடைந்த, கசியும் அல்லது தவறான பொருட்களுக்கு மட்டுமே மாற்றம் அல்லது திரும்பப் பெறுதல் ஏற்கப்படும். திறந்த அல்லது பயன்படுத்திய பொருட்கள் ஏற்கப்படாது.'],
            ['பணம் திரும்பப் பெறுதல்', 'அங்கீகரிக்கப்பட்ட 30 வேலை நாட்களுக்குள் அசல் கட்டண முறையில் பணம் திருப்பி அளிக்கப்படும்.']
          ]
        }
      }
    },
    skip: 'தவிர்'
  },

  te: {
    tagline: 'ఆవిష్కరణ ఇక్కడే మొదలవుతుంది',
    shippingPolicy: '₹{threshold} కంటే ఎక్కువ విలువైన ఆర్డర్లకు ఉచిత డెలివరీ. ₹{threshold} వరకు డెలివరీ ఛార్జీ ₹{fee}.',
    closeIngredient: 'మూసివేయి',
    nature: { title: 'ప్రకృతి మేలు', body: 'మందార రేకుల నుంచి మెంతుల వరకు కేశధర్షిణి నూనెలోని పదమూడు మూలికలను తెలుసుకోండి.', previous: 'మునుపటి పేజీ', next: 'తదుపరి పేజీ', pagesLabel: 'పదార్థాల పేజీలు', pageOf: 'పేజీ {page} / {total}' },
    ingredientGroups: { hair: 'హెయిర్ ఆయిల్', roll: 'రోల్-ఆన్' },
    nav: { home: 'హోమ్', offers: 'ఆఫర్లు', shop: 'ఆర్డర్', ingredients: 'పదార్థాలు', about: 'మా గురించి', contact: 'సంప్రదించండి', cart: 'కార్ట్' },
    header: {
      mainNav: 'ప్రధానం',
      language: 'భాష',
      menu: 'మెనూ',
      ownerLoginTitle: 'యజమాని / అడ్మిన్ లాగిన్',
      ownerLogin: 'యజమాని లాగిన్',
      ownerLoginDesc: 'అడ్మిన్ డ్యాష్‌బోర్డ్ తెరవండి',
      lightMode: 'లైట్ మోడ్',
      darkMode: 'డార్క్ మోడ్',
      switchToLight: 'లైట్ మోడ్‌కు మారండి',
      switchToDark: 'డార్క్ మోడ్‌కు మారండి',
      search: 'వెతకండి',
      searchPlaceholder: 'ఉత్పత్తులను వెతకండి…',
      searchHint: 'ఉత్పత్తి పేరు, సమస్య లేదా ఉపయోగాన్ని టైప్ చేయండి.',
      searchEmpty: '“{q}”కు సరిపోయే ఉత్పత్తులు లేవు.',
      closeSearch: 'శోధనను మూసివేయండి',
      adminLogin: 'అడ్మిన్ లాగిన్'
    },
    offer: { banner: 'మొదటి ఆర్డర్ ఆఫర్: ప్రతి ఉత్పత్తి కేవలం ₹{offer} (MRP ₹{price})', short: 'మొదటి ఆర్డర్ ₹{offer}' },
    seasonal: {
      label: 'పరిమిత సమయం', title: 'కాలానుగుణ ఆఫర్లు',
      intro: 'సీజన్ కోసం ప్రత్యేక డీల్స్ — అయిపోయే ముందు రండి.',
      empty: 'ప్రస్తుతం కాలానుగుణ ఆఫర్లు లేవు — త్వరలో మళ్లీ చూడండి!',
      valid: 'ఆఫర్ కాలం'
    },
    hero: {
      products: 'మూలికా ఉత్పత్తులు',
      ingredients: 'మూలికా పదార్థాలు',
      eyebrow: 'స్వచ్ఛమైన మూలికలు. నిజాయితీతో సంరక్షణ. కనిపించే ఫలితాలు.',
      positioning: 'సాంప్రదాయ మూలికలు, ఆధునిక సంరక్షణ కలిసే చోటు.',
      title: 'ప్రకృతి మొదలయ్యే చోట,',
      accent: 'ఆరోగ్యం వెల్లివిరుస్తుంది.',
      cta: 'ఇప్పుడే కొనండి',
      scrollDown: 'క్రిందికి స్క్రోల్ చేయండి'
    },
    home: {
      productsTitle: 'మా ఉత్పత్తులు',
      whyTitle: 'మహాదర్శ్ని హెర్బ్‌ల్యాబ్ ఎందుకు?',
      whyEyebrow: 'సరళమైన రూపకల్పన',
      whyIntro: 'అర్థం కాని పొడవైన పదార్థాల జాబితాలు లేవు, మీరు ఏమి రాసుకుంటున్నారో అనే సందేహం లేదు. పేరు చెప్పగల మూలికలు, చేత్తో తనిఖీ చేయగల చిన్న బ్యాచ్‌లు, మీరు నమ్మగల చెక్అవుట్ మాత్రమే.',
      why: [
        { t: 'ప్రకృతిలో వేళ్లూనినది', d: 'స్వచ్ఛమైన మూలికలు, మొక్కల సారాలతో తయారు; శ్రద్ధగా ఎంచుకుని, సహజ రూపానికి దగ్గరగా ఉంచాం. మినరల్ ఆయిల్ లేదు, కఠిన రసాయనాలు లేవు.' },
        { t: 'రోజువారీ జీవితానికి తగినది', d: 'తేలికగా, సులభంగా వాడుకునేలా, మీ దినచర్యలో సులువుగా ఇమిడిపోతుంది. ప్రతిరోజూ వాడదగిన మృదువైన సంరక్షణ.' },
        { t: 'ప్రతి చుక్కలో సంప్రదాయం', d: 'తరతరాలుగా నమ్మిన ఇంటి చిట్కాల స్ఫూర్తితో, శుభ్రమైన ఆధునిక బాటిల్‌లో మీ కోసం.' },
        { t: 'మీ ఇంటి గుమ్మం వరకు శ్రద్ధ', d: 'సురక్షితమైన UPI, కార్డ్, నెట్ బ్యాంకింగ్ చెల్లింపులు, లైవ్ ఆర్డర్ ట్రాకింగ్, సహాయానికి సిద్ధంగా ఉన్న మనుషులు — చెక్అవుట్ నుంచి మీ ఇంటి వరకు.' }
      ]
    },
    product: {
      mrp: 'MRP', offer: 'ఆఫర్ ధర', addToCart: 'కార్ట్‌కు జోడించండి', added: 'జోడించబడింది!',
      buyNow: 'ఇప్పుడే కొనండి', viewDetails: 'వివరాలు', size: 'పరిమాణం', howToUse: 'వాడే విధానం',
      benefits: 'ప్రయోజనాలు', ingredients: 'ముఖ్య పదార్థాలు', inclTax: 'అన్ని పన్నులతో కలిపి', outOfStock: 'స్టాక్‌లో లేదు',
      qty: 'పరిమాణం', notFound: 'ఉత్పత్తి కనబడలేదు', backToShop: 'షాప్‌కు తిరిగి వెళ్ళండి', caution: 'జాగ్రత్త', photo: 'ఫోటో', video: 'వీడియో',
      share: 'షేర్ చేయండి', linkCopied: 'లింక్ కాపీ చేయబడింది', details: 'ఉత్పత్తి వివరాలు',
      customersViewed: 'కస్టమర్లు వీటిని కూడా చూశారు', ratingsReviews: 'రేటింగ్‌లు & సమీక్షలు', noReviews: 'ఈ ఉత్పత్తికి ఇంకా సమీక్షలు లేవు.',
      basedOnReviews: '{count} సమీక్షల ఆధారంగా', beFirstReview: '{name} ను మొదట రేట్ చేసి సమీక్షించండి.',
      writeReview: 'సమీక్ష రాయండి', loginToReview: 'రేటింగ్ మరియు సమీక్ష జోడించడానికి లాగిన్ అవ్వండి.',
      reviewPlaceholder: '{name} మీ అనుభవం ఎలా ఉంది?', postReview: 'సమీక్షను పోస్ట్ చేయండి', posting: 'పోస్ట్ చేస్తోంది…', yourReview: 'మీ సమీక్ష',
      verifiedBuyer: 'ధృవీకరించిన కొనుగోలుదారు', yourName: 'మీ పేరు', anonymous: 'పేరు తెలియని వ్యక్తి',
      tapToRate: 'రేటింగ్ ఇవ్వడానికి నక్షత్రాలను నొక్కి, ఆపై మీ సమీక్ష రాయండి.',
      reviewThanks: 'ధన్యవాదాలు! మీ సమీక్ష పైన కనిపిస్తోంది.',
      pickStars: 'మొదట నక్షత్ర రేటింగ్‌ను నొక్కండి.',
      writeSomething: 'ఉత్పత్తి గురించి కొన్ని మాటలు రాయండి.'
    },
    cart: {
      invalidItems: 'కొనసాగడానికి అందుబాటులో లేని వస్తువులను తీసివేయండి. ఇతర వస్తువుల ధరలు పైన ఉన్నాయి.',
      priceRetryHint: 'ధరల సేవను చేరుకోలేకపోయాము. మళ్లీ ప్రయత్నించండి.',
      title: 'మీ కార్ట్', empty: 'మీ కార్ట్ ఖాళీగా ఉంది.', continue: 'షాపింగ్ కొనసాగించండి',
      remove: 'తొలగించు', subtotal: 'ఉపమొత్తం', mrpTotal: 'MRP మొత్తం', discount: 'మొదటి ఆర్డర్ తగ్గింపు',
      shipping: 'డెలివరీ', free: 'ఉచితం', total: 'మొత్తం', checkout: 'చెక్అవుట్‌కు వెళ్ళండి',
      checkoutSoon: 'OTP లాగిన్ మరియు Razorpay చెల్లింపుతో చెక్అవుట్ త్వరలో వస్తుంది.',
      pincode: 'పిన్ కోడ్',
      house: 'ఇంటి నం. / టవర్ / బ్లాక్',
      street: 'భవనం, వీధి, ప్రాంతం',
      town: 'ప్రాంతం / పట్టణం',
      city: 'నగరం / జిల్లా',
      state: 'రాష్ట్రం',
      toPayment: 'చెల్లింపుకు కొనసాగండి',
      priceDetails: 'ధర వివరాలు',
      address: 'డెలివరీ చిరునామా',
      review: 'ఆర్డర్ మొత్తం చూడండి',
      firstOrderEstimate: 'మొదటి ఆర్డర్ అంచనా. చెక్అవుట్ సమయంలో అర్హత తనిఖీ చేస్తాము.',
      editDetails: 'వివరాలు మార్చండి',
      razorpay: 'Razorpay · త్వరలో',
      seasonalDiscount: 'సీజనల్ తగ్గింపు',
      unavailable: 'ప్రస్తుతం ధరను లెక్కించలేకపోయాము.',
      loading: 'లెక్కిస్తోంది…'
    },
    about: {
      title: 'మా గురించి',
      body: 'మీ జుట్టు, చర్మం మరియు అలసిన కండరాల రోజువారీ సంరక్షణకు సంప్రదాయ మూలికా జ్ఞానం.'
    },
    reach: {
      title: "సహజంగా మరింత మెరుగ్గా అనిపించేందుకు సిద్ధమా?",
      intro: "ఉత్పత్తులు, ఆర్డర్ల గురించి ఫోన్, వాట్సాప్ లేదా ఇమెయిల్ ద్వారా సంప్రదించండి.",
      call: "కాల్",
      whatsapp: "వాట్సాప్",
      email: "ఇమెయిల్",
      follow: "ఇన్‌స్టాగ్రామ్‌లో అనుసరించండి", instagram: "ఇన్‌స్టాగ్రామ్",
      explore: "అన్వేషించండి",
      top: "పైకి వెళ్లండి",
      credit: "రూపకల్పన, అభివృద్ధి",
      websiteInvite: "ఇలాంటి వెబ్‌సైట్ కావాలా? {brand} వెబ్‌సైట్‌ను సందర్శించడానికి నొక్కండి.",
      support: "సహాయం: {hours} · ఫిర్యాదులు, అభిప్రాయాలు మరియు సూచనలు:"
    },
    contact: {
      title: 'మమ్మల్ని సంప్రదించండి', name: 'మీ పేరు', phone: 'మొబైల్ నంబర్', email: 'ఈమెయిల్ (ఐచ్ఛికం)',
      message: 'సందేశం', send: 'పంపండి', sent: 'ధన్యవాదాలు! మేము త్వరలో మిమ్మల్ని సంప్రదిస్తాము.',
      error: 'పంపలేకపోయాము. దయచేసి మళ్ళీ ప్రయత్నించండి.'
    },
    footer: {
      rights: 'అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
      disclaimer: 'ఇవి మూలికా ఉత్పత్తులు. ఫలితాలు వ్యక్తిని బట్టి మారవచ్చు. లక్షణాలు కొనసాగితే వైద్యుడిని సంప్రదించండి.',
      customerCare: 'కస్టమర్ కేర్',
      policiesLabel: 'స్టోర్ విధానాలు',
      aboutUs: 'మా గురించి',
      contactUs: 'మమ్మల్ని సంప్రదించండి',
      shop: 'షాప్',
      shopDetails: 'ఉత్పత్తి వివరాలు & ధరలు'
    },
    fx: {
      firstOrder: 'మొదటి ఆర్డర్',
      onFirstOrder: 'మీ మొదటి ఆర్డర్‌పై',
      offerTitle: '{off}% తగ్గింపు', every: 'ప్రతి ఉత్పత్తి', from: 'నుండి', only: 'మాత్రమే', cta: 'ఇప్పుడే కొనండి', off: 'తగ్గింపు',
      welcomeTitle: 'Mahadharshni Herblab కు స్వాగతం',
      welcomeBody: 'ప్రతి ఉత్పత్తిపై గొప్ప ఆఫర్లు — ₹{offer} నుండి, {off}% వరకు తగ్గింపు.',
      welcomeCta: 'ఆఫర్ పొందండి', welcomeLater: 'తర్వాత చూస్తాను',
      added: '{name} కార్ట్‌లో చేరింది', viewCart: 'కార్ట్ చూడండి', logoHint: 'లోగోను తాకండి', close: 'మూసివేయి'
    },
    checkoutSteps: { label: 'కొనుగోలు దశలు', bag: 'బ్యాగ్', address: 'చిరునామా', payment: 'చెల్లింపు', backToBag: 'బ్యాగ్\u200cకు తిరిగి వెళ్ళండి' },
    payment: {
      title: 'చెల్లింపు',
      awaiting: 'చెల్లింపు నిర్ధారణ కోసం వేచి ఉంది. దయచేసి కొద్దిసేపట్లో చెల్లింపు స్థితిని తనిఖీ చేయండి.',
      testDesc: 'టెస్ట్ చెల్లింపు - నిజమైన డబ్బు కాదు',
      orderDesc: 'మూలికా ఉత్పత్తుల ఆర్డర్',
      confirming: 'చెల్లింపు నిర్ధారించబడుతోంది. దయచేసి ఈ పేజీని తెరిచి ఉంచండి.',
      checkAgainHint: 'మళ్లీ తనిఖీ చేయడానికి క్రింది బటన్‌ను ఉపయోగించండి; రెండోసారి చెల్లించవద్దు.',
      closed: 'చెక్అవుట్ మూసివేయబడింది. ఏ చెల్లింపూ నిర్ధారించబడలేదు. మీరు స్థితిని తనిఖీ చేయవచ్చు లేదా మళ్లీ ప్రయత్నించవచ్చు.',
      failed: 'చెల్లింపు విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
      testSuccessTitle: 'టెస్ట్ చెల్లింపు విజయవంతమైంది',
      successTitle: 'చెల్లింపు విజయవంతమైంది',
      testSuccessBody: 'ఇది ఒక టెస్ట్ లావాదేవీ. నిజమైన డబ్బు వసూలు చేయబడలేదు మరియు ఇది డెలివరీ ఆర్డర్ కాదు.',
      successBody: 'ధన్యవాదాలు. మీ చెల్లింపు ధృవీకరించబడింది మరియు మీ ఆర్డర్ నిర్ధారించబడింది.',
      orderRef: 'ఆర్డర్ నంబర్:',
      paymentRef: 'చెల్లింపు నంబర్:',
      continueShopping: 'షాపింగ్ కొనసాగించండి',
      processing: 'ప్రాసెస్ అవుతోంది…',
      checkRetry: 'చెల్లింపు తనిఖీ / మళ్లీ ప్రయత్నించండి',
      payNow: 'Razorpay ద్వారా సురక్షితంగా చెల్లించండి'
    },
    policyPage: {
      eyebrow: 'Mahadharshni Herblab · కస్టమర్ కేర్',
      navLabel: 'కస్టమర్ సమాచారం',
      contactHeading: 'మమ్మల్ని సంప్రదించండి',
      contactBody: 'ఫిర్యాదులు, అభిప్రాయాలు, సూచనలు లేదా మీ ఆర్డర్ గురించిన ప్రశ్నల కోసం మమ్మల్ని సంప్రదించండి. సహాయం {hours} అందుబాటులో ఉంటుంది.',
      items: {
        'privacy-policy': {
          title: 'గోప్యతా విధానం',
          sections: [
            ['మేము సేకరించే సమాచారం', 'మీరు మమ్మల్ని సంప్రదించినప్పుడు లేదా చెక్అవుట్ వివరాలను సమర్పించినప్పుడు, మీ పేరు, ఫోన్ నంబర్, డెలివరీ చిరునామా, విచారణ మరియు ఆర్డర్ వివరాలను మేము సేకరిస్తాము.'],
            ['సమాచారాన్ని మేము ఎలా ఉపయోగిస్తాము', 'విచారణలకు సమాధానం ఇవ్వడానికి, ఆర్డర్ అర్హతను లెక్కించడానికి, డెలివరీని ఏర్పాటు చేయడానికి మరియు ఆర్డర్ సహాయం అందించడానికి ఈ సమాచారాన్ని ఉపయోగిస్తాము.'],
            ['బ్రౌజర్ నిల్వ', 'మీ కార్ట్ మరియు ప్రాధాన్యతలను గుర్తుంచుకోవడానికి వెబ్‌సైట్ బ్రౌజర్ నిల్వను ఉపయోగిస్తుంది. మీరు బ్రౌజర్ సెట్టింగ్‌లలో దీన్ని క్లియర్ చేయవచ్చు.'],
            ['గోప్యతా విచారణలు', 'మీ సమాచారం గురించి అడగడానికి లేదా సవరణ/తొలగింపు కోరడానికి మమ్మల్ని సంప్రదించండి.']
          ]
        },
        'terms-and-conditions': {
          title: 'నిబంధనలు & షరతులు',
          sections: [
            ['మాతో షాపింగ్', 'ఈ నిబంధనలు Mahadharshni Herblab తో షాపింగ్‌ను వివరిస్తాయి. ఆర్డర్ చేసే ముందు ఉత్పత్తి వివరాలు, పరిమాణం, చిరునామా మరియు తుది ధరను పరిశీలించండి.'],
            ['ఉత్పత్తులు మరియు ధరలు', 'ఉత్పత్తి పేజీలు వివరాలు, పరిమాణాలు మరియు భారతీయ రూపాయలలో ధరలను చూపుతాయి. తగ్గింపులు మరియు డెలివరీ ఛార్జీలు కార్ట్‌లో కనిపిస్తాయి.'],
            ['చెక్అవుట్ మరియు చెల్లింపు', 'చిరునామాను సమర్పించడం వల్ల పెండింగ్ చెక్అవుట్ ఏర్పడుతుంది; అది స్వయంగా చెల్లింపును నిర్ధారించదు. మరొక చెల్లింపు చేసే ముందు స్థితిని తనిఖీ చేయండి.'],
            ['ఉత్పత్తి వినియోగం', 'వాడే ముందు ఉత్పత్తి లేబుల్ మరియు సూచనలను చదవండి. వెబ్‌సైట్ సమాచారం అర్హత కలిగిన వైద్యుని సలహాకు ప్రత్యామ్నాయం కాదు.'],
            ['ఆర్డర్ సహాయం', 'డెలివరీ, రద్దు మరియు ఆర్డర్ సమస్యల కోసం మా షిప్పింగ్ విధానం మరియు రద్దు & రీఫండ్ విధానాన్ని చూడండి.']
          ]
        },
        'shipping-policy': {
          title: 'షిప్పింగ్ విధానం',
          sections: [
            ['భారతదేశంలో షిప్పింగ్', '₹1,000 పైన ఉచిత షిప్పింగ్ | ₹1,000 లోపు ₹80 షిప్పింగ్.'],
            ['డెలివరీ ప్రాంతాలు', 'మేము భారతదేశంలో మాత్రమే డెలివరీ చేస్తాము. దయచేసి సరైన భారతీయ చిరునామా, పిన్ కోడ్ మరియు ఫోన్ నంబర్ ఇవ్వండి.'],
            ['షిప్పింగ్ లెక్కింపు', 'తగ్గింపుల తర్వాత సరుకు ఉపమొత్తంపై షిప్పింగ్ లెక్కించబడుతుంది. సరిగ్గా ₹1,000 వద్ద షిప్పింగ్ ఛార్జీ ₹80.'],
            ['డెలివరీ చిరునామా', 'దయచేసి పూర్తి చిరునామా మరియు సరైన పిన్ కోడ్ ఇవ్వండి. మార్పు అవసరమైతే వెంటనే సంప్రదించండి.'],
            ['పంపడం మరియు డెలివరీ', 'ఆర్డర్ నిర్ధారణ తర్వాత 2 పనిదినాలలో పంపబడుతుంది. 7 పనిదినాలలో డెలివరీ అంచనా వేయబడుతుంది.'],
            ['ఆలస్యం లేదా నష్టం', 'డెలివరీ ఆలస్యం లేదా నష్టం కోసం మీ ఆర్డర్ నంబర్‌తో మమ్మల్ని సంప్రదించండి.']
          ]
        },
        'cancellation-refund-policy': {
          title: 'రద్దు & రీఫండ్ విధానం',
          sections: [
            ['రద్దు అభ్యర్థన', 'ఆర్డర్ పంపకముందే ఎలాంటి ఛార్జీ లేకుండా రద్దు చేయవచ్చు. పంపిన తర్వాత రద్దు చేయలేరు.'],
            ['దెబ్బతిన్న లేదా తప్పు ఉత్పత్తులు', 'డెలివరీ తర్వాత 10 పనిదినాలలోపు ఫోటోలు మరియు ఆర్డర్ నంబర్‌తో తెలియజేయండి.'],
            ['రిటర్న్ అర్హత', 'దెబ్బతిన్న, లీక్ అవుతున్న లేదా తప్పు ఉత్పత్తులకు మాత్రమే రిటర్న్ లేదా రీప్లేస్‌మెంట్ అంగీకరించబడుతుంది. తెరిచిన ఉత్పత్తులు అంగీకరించబడవు.'],
            ['రీఫండ్లు', 'ఆమోదించిన 30 పనిదినాలలోపు అసలు చెల్లింపు పద్ధతికి రీఫండ్ ప్రాసెస్ చేయబడుతుంది.']
          ]
        }
      }
    },
    skip: 'దాటవేయి'
  },

  hi: {
    tagline: 'नवाचार यहीं से शुरू होता है',
    shippingPolicy: '₹{threshold} से अधिक के ऑर्डर पर मुफ़्त डिलीवरी। ₹{threshold} तक के ऑर्डर पर ₹{fee} डिलीवरी शुल्क।',
    closeIngredient: 'बंद करें',
    nature: { title: 'प्रकृति की अच्छाई', body: 'गुड़हल की पंखुड़ियों से लेकर मेथी के दानों तक, जानें केशधर्शनी हेयर ऑयल की तेरह जड़ी-बूटियों के बारे में।', previous: 'पिछली स्लाइड', next: 'अगली स्लाइड', pagesLabel: 'सामग्री पृष्ठ', pageOf: 'पृष्ठ {page} / {total}' },
    ingredientGroups: { hair: 'हेयर ऑयल', roll: 'रोल-ऑन' },
    nav: { home: 'होम', offers: 'ऑफ़र', shop: 'ऑर्डर', ingredients: 'सामग्री', about: 'हमारे बारे में', contact: 'संपर्क', cart: 'कार्ट' },
    header: {
      mainNav: 'मुख्य',
      language: 'भाषा',
      menu: 'मेनू',
      ownerLoginTitle: 'मालिक / एडमिन लॉगिन',
      ownerLogin: 'मालिक लॉगिन',
      ownerLoginDesc: 'एडमिन डैशबोर्ड खोलें',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      switchToLight: 'लाइट मोड पर जाएँ',
      switchToDark: 'डार्क मोड पर जाएँ',
      search: 'खोजें',
      searchPlaceholder: 'उत्पाद खोजें…',
      searchHint: 'उत्पाद का नाम, समस्या या फ़ायदा लिखें।',
      searchEmpty: '“{q}” से मेल खाता कोई उत्पाद नहीं मिला।',
      closeSearch: 'खोज बंद करें',
      adminLogin: 'एडमिन लॉगिन'
    },
    offer: { banner: 'पहले ऑर्डर का ऑफ़र: हर प्रोडक्ट सिर्फ़ ₹{offer} (MRP ₹{price})', short: 'पहला ऑर्डर ₹{offer}' },
    seasonal: {
      label: 'सीमित समय', title: 'मौसमी ऑफ़र',
      intro: 'इस मौसम के खास ऑफ़र — खत्म होने से पहले आएँ।',
      empty: 'अभी कोई मौसमी ऑफ़र नहीं है — जल्दी फिर देखें!',
      valid: 'ऑफ़र अवधि'
    },
    hero: {
      products: 'हर्बल उत्पाद',
      ingredients: 'हर्बल सामग्री',
      eyebrow: 'शुद्ध जड़ी-बूटियाँ। सच्ची देखभाल। दिखते नतीजे।',
      positioning: 'जहाँ पारंपरिक जड़ी-बूटियाँ आधुनिक देखभाल से मिलती हैं।',
      title: 'जहाँ प्रकृति की शुरुआत,',
      accent: 'वहीं सेहत का साथ।',
      cta: 'अभी खरीदें',
      scrollDown: 'नीचे स्क्रॉल करें'
    },
    home: {
      productsTitle: 'हमारे प्रोडक्ट',
      whyTitle: 'महादर्शनी हर्बलैब क्यों?',
      whyEyebrow: 'सरल, सोच-समझकर बनाया गया',
      whyIntro: 'न लंबे-चौड़े अनजाने तत्वों की सूची, न यह अंदाज़ा कि आप अपनी त्वचा पर क्या लगा रहे हैं। बस वे जड़ी-बूटियाँ जिन्हें आप जानते हैं, छोटे बैच जिन्हें हाथ से जाँचा जा सके, और एक भरोसेमंद चेकआउट।',
      why: [
        { t: 'प्रकृति से जुड़ी जड़ें', d: 'शुद्ध जड़ी-बूटियों और पौधों के अर्क से बना, ध्यान से चुना और प्राकृतिक रूप के करीब रखा गया। न मिनरल ऑयल, न कठोर केमिकल।' },
        { t: 'रोज़मर्रा की ज़िंदगी के लिए', d: 'हल्का, इस्तेमाल में आसान और आपकी दिनचर्या में आसानी से शामिल। ऐसी कोमल देखभाल जो आप हर दिन अपना सकें।' },
        { t: 'हर बूँद में परंपरा', d: 'पीढ़ियों से भरोसेमंद घरेलू नुस्खों से प्रेरित, एक साफ़ और आधुनिक बोतल में आपके लिए।' },
        { t: 'आपके दरवाज़े तक देखभाल', d: 'सुरक्षित UPI, कार्ड और नेट बैंकिंग भुगतान, लाइव ऑर्डर ट्रैकिंग और मदद के लिए तैयार असली लोग — चेकआउट से आपके दरवाज़े तक।' }
      ]
    },
    product: {
      mrp: 'MRP', offer: 'ऑफ़र कीमत', addToCart: 'कार्ट में डालें', added: 'जोड़ दिया!',
      buyNow: 'अभी खरीदें', viewDetails: 'विवरण देखें', size: 'साइज़', howToUse: 'इस्तेमाल का तरीका',
      benefits: 'फ़ायदे', ingredients: 'मुख्य सामग्री', inclTax: 'सभी टैक्स सहित', outOfStock: 'स्टॉक में नहीं',
      qty: 'मात्रा', notFound: 'प्रोडक्ट नहीं मिला', backToShop: 'शॉप पर वापस जाएँ', caution: 'सावधानी', photo: 'फ़ोटो', video: 'वीडियो',
      share: 'शेयर करें', linkCopied: 'लिंक कॉपी हो गया', details: 'प्रोडक्ट विवरण',
      customersViewed: 'ग्राहकों ने यह भी देखा', ratingsReviews: 'रेटिंग और समीक्षाएँ', noReviews: 'इस प्रोडक्ट के लिए अभी तक कोई समीक्षा नहीं है.',
      basedOnReviews: '{count} समीक्षाओं के आधार पर', beFirstReview: '{name} को सबसे पहले रेट और समीक्षा करें.',
      writeReview: 'समीक्षा लिखें', loginToReview: 'रेटिंग और समीक्षा जोड़ने के लिए लॉग इन करें.',
      reviewPlaceholder: '{name} के साथ आपका अनुभव कैसा रहा?', postReview: 'समीक्षा पोस्ट करें', posting: 'पोस्ट हो रहा है…', yourReview: 'आपकी समीक्षा',
      verifiedBuyer: 'सत्यापित खरीदार', yourName: 'आपका नाम', anonymous: 'अज्ञात',
      tapToRate: 'रेटिंग देने के लिए सितारों पर टैप करें, फिर अपनी समीक्षा लिखें।',
      reviewThanks: 'धन्यवाद! आपकी समीक्षा ऊपर दिख रही है।',
      pickStars: 'पहले स्टार रेटिंग पर टैप करें।',
      writeSomething: 'उत्पाद के बारे में कुछ शब्द लिखें।'
    },
    cart: {
      invalidItems: 'आगे बढ़ने के लिए अनुपलब्ध उत्पाद हटाएँ। उपलब्ध उत्पादों की कीमतें ऊपर दी गई हैं।',
      priceRetryHint: 'कीमत सेवा से संपर्क नहीं हो पाया। फिर कोशिश करें।',
      title: 'आपका कार्ट', empty: 'आपका कार्ट खाली है।', continue: 'खरीदारी जारी रखें',
      remove: 'हटाएँ', subtotal: 'उप-योग', mrpTotal: 'MRP कुल', discount: 'पहले ऑर्डर की छूट',
      shipping: 'डिलीवरी', free: 'मुफ़्त', total: 'कुल', checkout: 'चेकआउट करें',
      checkoutSoon: 'OTP लॉगिन और Razorpay भुगतान के साथ चेकआउट जल्द आ रहा है।',
      pincode: 'पिन कोड',
      house: 'मकान नंबर / टावर / ब्लॉक',
      street: 'भवन, सड़क, इलाका',
      town: 'इलाका / कस्बा',
      city: 'शहर / ज़िला',
      state: 'राज्य',
      toPayment: 'भुगतान के लिए आगे बढ़ें',
      priceDetails: 'मूल्य विवरण',
      address: 'डिलीवरी का पता',
      review: 'ऑर्डर का कुल देखें',
      firstOrderEstimate: 'पहले ऑर्डर का अनुमान। पात्रता चेकआउट पर जाँची जाएगी।',
      editDetails: 'विवरण बदलें',
      razorpay: 'Razorpay · जल्द उपलब्ध',
      seasonalDiscount: 'मौसमी छूट',
      unavailable: 'अभी कार्ट की कीमत उपलब्ध नहीं है।',
      loading: 'गणना हो रही है…'
    },
    about: {
      title: 'हमारे बारे में',
      body: 'आपके बालों, त्वचा और थकी मांसपेशियों की रोज़ाना देखभाल के लिए पारंपरिक हर्बल ज्ञान।'
    },
    reach: {
      title: "कुदरती देखभाल से बेहतर महसूस करने के लिए तैयार हैं?",
      intro: "उत्पाद और ऑर्डर से जुड़ी मदद के लिए कॉल, व्हाट्सऐप या ईमेल करें।",
      call: "कॉल करें",
      whatsapp: "व्हाट्सऐप करें",
      email: "ईमेल करें",
      follow: "इंस्टाग्राम पर फ़ॉलो करें", instagram: "इंस्टाग्राम",
      explore: "देखें",
      top: "ऊपर जाएँ",
      credit: "डिज़ाइन और विकास",
      websiteInvite: "ऐसी वेबसाइट चाहिए? {brand} की साइट देखने के लिए टैप करें।",
      support: "सहायता: {hours} · शिकायतें, प्रतिक्रिया और सुझाव:"
    },
    contact: {
      title: 'संपर्क करें', name: 'आपका नाम', phone: 'मोबाइल नंबर', email: 'ईमेल (वैकल्पिक)',
      message: 'संदेश', send: 'भेजें', sent: 'धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे।',
      error: 'भेजा नहीं जा सका। कृपया फिर से कोशिश करें।'
    },
    footer: {
      rights: 'सर्वाधिकार सुरक्षित।',
      disclaimer: 'ये हर्बल उत्पाद हैं। परिणाम व्यक्ति के अनुसार अलग हो सकते हैं। लक्षण बने रहने पर डॉक्टर से सलाह लें।',
      customerCare: 'ग्राहक सेवा',
      policiesLabel: 'स्टोर नीतियाँ',
      aboutUs: 'हमारे बारे में',
      contactUs: 'संपर्क करें',
      shop: 'शॉप',
      shopDetails: 'उत्पाद विवरण और मूल्य'
    },
    fx: {
      firstOrder: 'पहला ऑर्डर',
      onFirstOrder: 'आपके पहले ऑर्डर पर',
      offerTitle: '{off}% की छूट', every: 'हर प्रोडक्ट', from: 'से', only: 'सिर्फ़', cta: 'अभी खरीदें', off: 'छूट',
      welcomeTitle: 'Mahadharshni Herblab में आपका स्वागत है',
      welcomeBody: 'हर प्रोडक्ट पर शानदार ऑफ़र — ₹{offer} से, {off}% तक की छूट।',
      welcomeCta: 'ऑफ़र पाएँ', welcomeLater: 'बाद में',
      added: '{name} कार्ट में जुड़ गया', viewCart: 'कार्ट देखें', logoHint: 'लोगो को छुएँ', close: 'बंद करें'
    },
    checkoutSteps: { label: 'खरीदारी के चरण', bag: 'बैग', address: 'पता', payment: 'भुगतान', backToBag: 'बैग पर वापस जाएँ' },
    payment: {
      title: 'भुगतान',
      awaiting: 'भुगतान की पुष्टि प्रतीक्षित है। कृपया थोड़ी देर में भुगतान स्थिति जाँचें।',
      testDesc: 'टेस्ट भुगतान - असली पैसे नहीं',
      orderDesc: 'हर्बल उत्पादों का ऑर्डर',
      confirming: 'भुगतान की पुष्टि हो रही है। कृपया इस पेज को खुला रखें।',
      checkAgainHint: 'फिर से जाँचने के लिए नीचे दिए बटन का उपयोग करें; दोबारा भुगतान न करें।',
      closed: 'चेकआउट बंद हो गया। कोई भुगतान पक्का नहीं हुआ है। आप स्थिति जाँच सकते हैं या फिर प्रयास कर सकते हैं।',
      failed: 'भुगतान विफल रहा। कृपया फिर से प्रयास करें।',
      testSuccessTitle: 'टेस्ट भुगतान सफल रहा',
      successTitle: 'भुगतान सफल रहा',
      testSuccessBody: 'यह एक टेस्ट लेनदेन था। कोई वास्तविक धनराशि नहीं काटी गई है और यह डिलीवरी ऑर्डर नहीं है।',
      successBody: 'धन्यवाद। आपका भुगतान सत्यापित हो गया है और आपका ऑर्डर पक्का हो गया है।',
      orderRef: 'ऑर्डर संदर्भ:',
      paymentRef: 'भुगतान संदर्भ:',
      continueShopping: 'खरीदारी जारी रखें',
      processing: 'प्रोसेस हो रहा है…',
      checkRetry: 'भुगतान जाँचें / फिर प्रयास करें',
      payNow: 'Razorpay से सुरक्षित भुगतान करें'
    },
    policyPage: {
      eyebrow: 'Mahadharshni Herblab · ग्राहक सेवा',
      navLabel: 'ग्राहक जानकारी',
      contactHeading: 'संपर्क करें',
      contactBody: 'शिकायतों, प्रतिक्रिया, सुझावों या अपने ऑर्डर से जुड़े सवालों के लिए हमसे संपर्क करें। सहायता {hours} उपलब्ध है।',
      items: {
        'privacy-policy': {
          title: 'गोपनीयता नीति',
          sections: [
            ['हम जो जानकारी एकत्र करते हैं', 'जब आप हमसे संपर्क करते हैं या चेकआउट विवरण जमा करते हैं, तो हम आपके द्वारा दी गई जानकारी एकत्र करते हैं, जैसे आपका नाम, फ़ोन नंबर, डिलीवरी पता, पूछताछ और ऑर्डर विवरण।'],
            ['हम जानकारी का उपयोग कैसे करते हैं', 'हम इस जानकारी का उपयोग पूछताछ का उत्तर देने, ऑर्डर पात्रता की गणना करने, डिलीवरी की व्यवस्था करने और ऑर्डर सहायता प्रदान करने के लिए करते हैं।'],
            ['ब्राउज़र स्टोरेज', 'वेबसाइट आपके कार्ट और प्राथमिकताओं को याद रखने के लिए ब्राउज़र स्टोरेज का उपयोग करती है। आप इसे ब्राउज़र सेटिंग्स में साफ़ कर सकते हैं।'],
            ['गोपनीयता पूछताछ', 'अपनी जानकारी के बारे में पूछने या सुधार/हटाने का अनुरोध करने के लिए हमसे संपर्क करें।']
          ]
        },
        'terms-and-conditions': {
          title: 'नियम एवं शर्तें',
          sections: [
            ['हमारे साथ खरीदारी', 'ये शर्तें Mahadharshni Herblab के साथ खरीदारी का वर्णन करती हैं। ऑर्डर करने से पहले उत्पाद जानकारी, मात्रा, डिलीवरी पता और अंतिम मूल्य की जाँच करें।'],
            ['उत्पाद और मूल्य निर्धारण', 'उत्पाद पृष्ठ भारतीय रुपये में विवरण, आकार और मूल्य दिखाते हैं। लागू छूट और शिपिंग शुल्क कार्ट में दिखाए जाते हैं।'],
            ['चेकआउट और भुगतान', 'पता जमा करने से लंबित चेकआउट बनता है; यह अपने आप भुगतान की पुष्टि नहीं करता। दोबारा भुगतान करने से पहले स्थिति जाँच लें।'],
            ['उत्पाद उपयोग', 'उपयोग से पहले उत्पाद लेबल और निर्देश पढ़ें। वेबसाइट की जानकारी योग्य चिकित्सक की सलाह का विकल्प नहीं है।'],
            ['ऑर्डर सहायता', 'डिलीवरी, रद्दीकरण और ऑर्डर समस्याओं के लिए हमारी शिपिंग नीति और रद्दीकरण व रिफंड नीति देखें।']
          ]
        },
        'shipping-policy': {
          title: 'शिपिंग नीति',
          sections: [
            ['भारत में शिपिंग', '₹1,000 से अधिक पर मुफ़्त शिपिंग | ₹1,000 से कम पर ₹80 शिपिंग।'],
            ['डिलीवरी क्षेत्र', 'हम केवल भारत के भीतर डिलीवरी करते हैं। कृपया सही भारतीय पता, पिन कोड और फ़ोन नंबर दें।'],
            ['शिपिंग की गणना', 'छूट के बाद सामान के उप-योग पर शिपिंग की गणना की जाती है। ठीक ₹1,000 पर शिपिंग शुल्क ₹80 है।'],
            ['डिलीवरी पता', 'कृपया पूरा पता और सही पिन कोड दें। सुधार की आवश्यकता हो तो तुरंत संपर्क करें।'],
            ['प्रोसेसिंग और डिलीवरी', 'ऑर्डर पुष्टि के 2 कार्यदिवसों के भीतर भेजा जाता है। 7 कार्यदिवसों के भीतर डिलीवरी अपेक्षित है।'],
            ['देरी या क्षतिग्रस्त डिलीवरी', 'डिलीवरी में देरी या नुकसान के लिए अपने ऑर्डर संदर्भ के साथ संपर्क करें।']
          ]
        },
        'cancellation-refund-policy': {
          title: 'रद्दीकरण एवं रिफंड नीति',
          sections: [
            ['रद्दीकरण का अनुरोध', 'ऑर्डर भेजे जाने से पहले बिना किसी शुल्क के रद्द किया जा सकता है। भेजे जाने के बाद रद्द नहीं किया जा सकता।'],
            ['क्षतिग्रस्त या गलत उत्पाद', 'डिलीवरी के 10 कार्यदिवसों के भीतर फ़ोटो और ऑर्डर संदर्भ के साथ सूचित करें।'],
            ['रिटर्न और पात्रता', 'केवल क्षतिग्रस्त, लीक या गलत उत्पादों के लिए रिटर्न या प्रतिस्थापन स्वीकार किया जाता है। खोले या उपयोग किए गए उत्पाद स्वीकार नहीं किए जाते।'],
            ['रिफंड', 'स्वीकृति के 30 कार्यदिवसों के भीतर मूल भुगतान माध्यम में रिफंड प्रोसेस किया जाता है।']
          ]
        }
      }
    },
    skip: 'छोड़ें'
  }
};
