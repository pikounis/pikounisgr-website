/* eslint-disable */

import { createI18n } from 'libraries/i18n';

// Array of supported locales
// The first in the array is treated as the default locale
const locales = ['el', 'en'];

// Dictionary of translations
const translations = {
    el: {
        address: 'Διονύσου 70, Κηφισιά',
        home: 'Αρχική',
        ourFish: 'τα ψαρια μας',
        gallery: 'Φωτογραφίες',
        awards: 'Διακρίσεις',
        whoWeAre: 'Ποιοι είμαστε',
        contact: 'Επικοινωνία',
        timeOpen: 'Δευτέρα - Σάββατο, 8:00πμ - 3:00μμ',
        contactIntro: 'Τηλεφωνήστε μας, στείλτε μας email ή ελάτε στο κατάστημά μας στην Κηφισιά.',
        phone: 'Τηλέφωνο',
        email: 'Email',
        addressLabel: 'Διεύθυνση',
        openingHours: 'Ωράριο',
        directions: 'Οδηγίες',
        findUs: 'Πώς θα μας βρείτε',
        footerTagline: 'Φρέσκο ψάρι και τροφοδοσίες σκαφών από το 1929.',
        followUs: 'Ακολουθήστε μας',
        allRightsReserved: 'All rights reserved.',
        awardsIntro: 'Οι πελάτες μας μάς βαθμολόγησαν με 8.0/10 στους Αετούς της Γαστρονομίας 2019.',
        awardsSection: 'Βραβεία',
        pressSection: 'Στον Τύπο',
        tapToEnlarge: 'Πατήστε για μεγέθυνση',
        close: 'Κλείσιμο',
        cert1Title: 'Πιστοποιητικό Διάκρισης',
        cert1Text: 'Αετοί της Γαστρονομίας 2019 · Αθήνα · 8.0/10',
        cert2Title: 'Βραβείο «Επιλογή Πελατών»',
        cert2Text: 'Διάκριση στο διαγωνισμό Αετοί της Γαστρονομίας 2019',
        cert3Title: 'Συγχαρητήρια Επιστολή',
        cert3Text: 'Αετοί της Γαστρονομίας 2019 · Συνολική βαθμολογία 8.0',
        press1Title: '«Στον αστερισμό των ιχθύων!»',
        press1Text: 'Αφιέρωμα περιοδικού στο ιχθυοπωλείο μας στην Κηφισιά',
        press2Title: '«Η θάλασσα στο πιάτο σας»',
        press2Text: 'Συνέντευξη με τον Παναγιώτη Πικούνη',
        press3Title: 'Ο Ηλίας Μαμαλάκης για τον Πικούνη',
        press3Text: 'Ο γνωστός σεφ ψωνίζει τα ψάρια του από εμάς',
        yachtIntro: 'Φρέσκο ψάρι και τρόφιμα, παραδομένα απευθείας στο σκάφος σας.',
        ys1Title: 'Τροφοδοσία στο σκάφος σας',
        ys2Title: 'Παράδοση όπου κι αν βρίσκεστε',
        ys3Title: '100% εγγύηση ποιότητας',
        orderTitle: 'Έτοιμοι για το επόμενο ταξίδι;',
        orderText: 'Τηλεφωνήστε μας ή στείλτε μας email με την παραγγελία σας ' +
            'και φροντίζουμε για τα υπόλοιπα.',
        callUs: 'Καλέστε μας',
        emailUs: 'Στείλτε email',
        galleryIntro: 'Μια ματιά στο κατάστημά μας στην Κηφισιά ' +
            'και στη φρεσκάδα της καθημερινής ψαριάς.',
        photoOf: ({ n, total }) => `Φωτογραφία ${n} από ${total}`,
        previous: 'Προηγούμενη',
        next: 'Επόμενη',
        menu: 'Μενού',
        today: 'Φρέσκα σήμερα',
        todayIntro: 'Τα φρέσκα ψάρια και θαλασσινά που έχουμε σήμερα στο κατάστημα.',
        todayListTitle: 'Στον πάγκο μας',
        todayEmpty: 'Η λίστα για σήμερα δεν είναι ακόμη έτοιμη. ' +
            'Τηλεφωνήστε μας για να μάθετε τι έχουμε σήμερα.',
        todayError: 'Δεν ήταν δυνατή η φόρτωση της λίστας.',
        todayClosed: 'Τις Κυριακές το κατάστημα είναι κλειστό. ' +
            'Η λίστα με τα φρέσκα ψάρια επιστρέφει τη Δευτέρα.',
        retry: 'Δοκιμάστε ξανά',
        todayNote: 'Η διαθεσιμότητα αλλάζει μέσα στη μέρα.',
        todayCall: 'Καλέστε για διαθεσιμότητα',
        googleRating: 'Βαθμολογία στο Google',
        heroEyebrow: 'Ιχθυοπωλείο στην Κηφισιά · από το 1929',
        heroTitle: 'Φρέσκο ψάρι, κάθε μέρα.',
        heroText: 'Μεγάλη ποικιλία σε ψάρια, θαλασσινά και οστρακοειδή, ' +
            'ακόμη και στα πιο δυσεύρετα είδη, για το σπίτι, το εστιατόριο ή το σκάφος σας.',
        seeOurFish: 'Δείτε τα ψάρια μας',
        ownerName: 'Παναγιώτης Πικούνης',
        statSince: 'Από το 1929',
        statSinceText: 'Η οικογένειά μας στην αγορά φρέσκου ψαριού',
        statRating: '8.0/10',
        statRatingText: 'Βαθμολογία πελατών, Αετοί της Γαστρονομίας 2019',
        statDelivery: 'Στο σκάφος σας',
        statDeliveryText: 'Τροφοδοσία και παράδοση όπου κι αν βρίσκεστε',
        explore: 'Ανακαλύψτε',
        exploreYacht: 'Φρέσκο ψάρι και τρόφιμα στο σκάφος σας.',
        exploreGallery: 'Μια ματιά στην καθημερινή μας ψαριά.',
        exploreAwards: 'Βραβεία και αφιερώματα στον Τύπο.',
        exploreContact: 'Ελάτε στο κατάστημα στην Κηφισιά.',
        theNamePikounis: 'Tο όνομα Πικούνης αποτελεί ορόσημο για την αγορά φρέσκου ψαριού,' +
            ' αφού μας εμπιστεύονται τα καλύτερα εστιατόρια και ξενοδοχεία της Αθήνας.' +
            ' Επισκεφθείτε σήμερα κιόλας το κατάστημα μας στην Κηφισιά για να ανακαλύψετε' +
            ' ένα μοναδικό ψαράδικο και να απολαύσετε την τεράστια ποικιλία σε ψάρια,' +
            ' θαλασσινά και οστρακοειδή, ακόμη και στα πιο δυσεύρετα είδη. ' +
            'Ύστερα από εμπειρία δεκαετιών σας παρέχουμε τρόφιμα υψηλών προδιαγραφών. ' +
            'Η εταιρία μας φροντίζει για τη φρεσκάδα των τροφίμων χρησιμοποιώντας τόσο ' +
            'ξεχωριστούς χώρους συντήρησης ανά είδος όσο και ειδικά οχήματα μεταφοράς' +
            ' των προϊόντων.\n' +
            '\n',
        yachtSupplies: 'Τροφοδοσίες σκαφών',
        ys1: 'Απευθυνόμαστε σε ανθρώπους που αγαπούν τη θάλασσα και την ελευθερία που αυτή ' +
            'προσφέρει. Με μία παραγγελία ερχόμαστε στο κοντινότερο σημείο και τροφοδοτούμε ' +
            'το σκάφος σας με τα προϊόντα που επιθυμείτε.',
        ys2: 'Η ομορφία της θάλασσας είναι συνυφασμένη με τη γαλήνη και την ηρεμία. Όπου ' +
            'και αν βρίσκεστε θα σας παραδώσουμε μέσω delivery τα προϊόντα μας κι εσείς θα ' +
            'συνεχίσετε να απολαμβάνετε το ταξίδι σας.',
        ys3: 'Εγγυόμαστε 100% ποιότητα σε όλα μας τα προϊόντα εφόσον τηρούμε όλες τις ' +
            'νόμιμες διαδικασίες εμπορίας και διαχείρισης τροφίμων προκειμένου να ικανοποιούμε' +
            ' πλήρως τους ανθρώπους που μας εμπιστεύονται τόσες δεκαετίες.',
    },

    en: {
        address: 'Dionysou 70, Kifisia',
        home: 'Home',
        ourFish: 'Our Fish',
        gallery: 'Gallery',
        awards: 'Awards',
        whoWeAre: 'Who we are',
        contact: 'Contact',
        timeOpen: 'Monday - Saturday, 8:00am - 3:00pm',
        contactIntro: 'Call us, send us an email or visit our shop in Kifisia.',
        phone: 'Phone',
        email: 'Email',
        addressLabel: 'Address',
        openingHours: 'Opening hours',
        directions: 'Directions',
        findUs: 'How to find us',
        footerTagline: 'Fresh fish and yacht supplies since 1929.',
        followUs: 'Follow us',
        allRightsReserved: 'All rights reserved.',
        awardsIntro: 'Our customers rated us 8.0/10 in the 2019 Eagles of Gastronomy awards.',
        awardsSection: 'Awards',
        pressSection: 'In the press',
        tapToEnlarge: 'Tap to enlarge',
        close: 'Close',
        cert1Title: 'Certificate of Distinction',
        cert1Text: 'Eagles of Gastronomy 2019 · Athens · 8.0/10',
        cert2Title: '“Customers’ Choice” award',
        cert2Text: 'Distinction in the Eagles of Gastronomy 2019 competition',
        cert3Title: 'Letter of Congratulations',
        cert3Text: 'Eagles of Gastronomy 2019 · Overall rating 8.0',
        press1Title: '“In the constellation of fish!”',
        press1Text: 'A magazine feature on our fish shop in Kifisia',
        press2Title: '“The sea on your plate”',
        press2Text: 'An interview with Panagiotis Pikounis',
        press3Title: 'Ilias Mamalakis on Pikounis',
        press3Text: 'The well-known chef buys his fish from us',
        yachtIntro: 'Fresh fish and groceries, delivered straight to your boat.',
        ys1Title: 'Provisioning for your boat',
        ys2Title: 'Delivered wherever you are',
        ys3Title: '100% quality guarantee',
        ys1: 'We serve people who love the sea and the freedom it offers. Place an order and ' +
            'we will meet you at the nearest point and stock your boat with the products you want.',
        ys2: 'The beauty of the sea goes hand in hand with peace and calm. Wherever you are, ' +
            'we will deliver our products to you, so you can carry on enjoying your trip.',
        ys3: 'We guarantee 100% quality in all our products, following every legal procedure for ' +
            'trading and handling food, so that we fully satisfy the people who have trusted us ' +
            'for so many decades.',
        orderTitle: 'Ready for your next trip?',
        orderText: 'Call us or email us your order and we will take care of the rest.',
        callUs: 'Call us',
        emailUs: 'Send an email',
        galleryIntro: 'A look inside our shop in Kifisia ' +
            'and at the freshness of the daily catch.',
        photoOf: ({ n, total }) => `Photo ${n} of ${total}`,
        previous: 'Previous',
        next: 'Next',
        menu: 'Menu',
        today: 'Fresh today',
        todayIntro: 'The fresh fish and seafood we have in the shop today.',
        todayListTitle: 'On our counter',
        todayEmpty: 'Today\'s list isn\'t ready yet. ' +
            'Call us to find out what we have today.',
        todayError: 'The list could not be loaded.',
        todayClosed: 'The shop is closed on Sundays. ' +
            'The list of fresh fish is back on Monday.',
        retry: 'Try again',
        todayNote: 'Availability changes during the day.',
        todayCall: 'Call to check availability',
        googleRating: 'Rating on Google',
        heroEyebrow: 'Fish shop in Kifisia · since 1929',
        heroTitle: 'Fresh fish, every day.',
        heroText: 'A wide variety of fish, seafood and shellfish, even the rarest kinds, ' +
            'for your home, your restaurant or your boat.',
        seeOurFish: 'See our fish',
        ownerName: 'Panagiotis Pikounis',
        statSince: 'Since 1929',
        statSinceText: 'Our family in the fresh fish trade',
        statRating: '8.0/10',
        statRatingText: 'Customer rating, Eagles of Gastronomy 2019',
        statDelivery: 'To your boat',
        statDeliveryText: 'Provisioning and delivery wherever you are',
        explore: 'Explore',
        exploreYacht: 'Fresh fish and groceries delivered to your boat.',
        exploreGallery: 'A look at our daily catch.',
        exploreAwards: 'Awards and press features.',
        exploreContact: 'Visit our shop in Kifisia.',
        theNamePikounis: 'The name Pikounis is the definition of fresh fish since the best restaurants ' +
            'and hotels of athens prefer us. Visit today our store in Kifisia to discover a unique store ' +
            'and the wide selection of fish, even the rare ones.',
        yachtSupplies: 'Yacht Supplies',
    },
}

const I18n = createI18n(
    locales,
    translations,
);

export default I18n;
