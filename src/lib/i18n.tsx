import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DEPT_TE, SERVICE_TE } from './catalogue-te'

export type Lang = 'en' | 'te'

/* ---------------------------------------------------------------- UI strings */

type Dict = Record<string, string>

const UI: Record<Lang, Dict> = {
  en: {
    'util.callOn': 'Call on:',
    'util.hours': 'Open Hours: Mon to Fri, 8.00 am to 6.00 pm',
    'util.council': 'Council',
    'util.vacancies': 'Vacancies',
    'util.grievances': 'Grievances',

    'a11y.title': 'Accessibility settings',
    'a11y.skip': 'Skip to Main Content',
    'a11y.textSize': 'Text size',
    'a11y.textDefault': 'Default text size',
    'a11y.textLarge': 'Large text size',
    'a11y.themeSwitch': 'Dark theme',
    'a11y.themeToDark': 'Switch to dark theme',
    'a11y.themeToLight': 'Switch to light theme',
    'a11y.language': 'Language',

    'nav.home': 'Home',
    'nav.lifeServices': 'Life Services',
    'nav.centres': 'Centres',
    'nav.contact': 'Contact',

    'cta.login': 'Login / Register',
    'cta.myProfile': 'My Profile',

    'leader.cm.role': "Hon'ble Chief Minister",
    'leader.cm.name': 'Sri A. Revanth Reddy',
    'leader.it.role': 'Minister for IT',
    'leader.it.name': 'Sri D. Sridhar Babu',

    'hero.badge': 'Reimagined around your life',
    'hero.title': 'Government services, organised around your life.',
    'hero.subtitle':
      'Stop hunting through departments. Find everything you need for each moment of life, birth, school, work, home, health and beyond, in one place.',
    'hero.searchPlaceholder': 'Search {n} life services, e.g. birth certificate, pension, driving licence…',
    'hero.searchBtn': 'Search',
    'hero.bandText': 'The official single-window guide to living, working and accessing services across Telangana.',
    'hero.exploreAll': 'Explore all 15 life stages',
    'hero.titleA': 'One portal,',
    'hero.titleB': 'every service.',
    'hero.chip.live': 'live',
    'hero.stat.services': 'Life Services',
    'hero.stat.stages': 'Life Stages Covered',
    'hero.stat.online': 'Available Online Today',
    'hero.stat.access': 'Portal Access',
    'hero.stat.lang': 'Languages Supported',

    'centres.eyebrow': 'Where to go in person',
    'centres.title': 'Authorized Service Providers across Telangana.',
    'centres.subtitle':
      'MeeSeva is delivered through authorised centres in every district. Below is the count of authorised service providers by district and operator category.',
    'centres.stat.total': 'Authorised centres',
    'centres.stat.districts': 'Districts covered',
    'centres.searchPlaceholder': 'Search a district…',
    'centres.clear': 'Clear search',
    'centres.showing': 'Showing {n} of {total} districts',
    'centres.allDistricts': 'All {n} districts',
    'centres.noMatch': 'No district matched that search.',
    'centres.col.sno': 'S.No',
    'centres.col.district': 'District',
    'centres.total': 'Total',
    'centres.subtotal': 'Subtotal',
    'centres.source':
      'Source: Authorized Service Provider listing published on the official MeeSeva portal, Government of Telangana. GOVT, TSTS, TSONLINE and OSS are the operator categories used by that listing.',

    'cat.eyebrow': 'Organised around your life',
    'cat.title': 'Find services by life stage.',
    'cat.searchPlaceholder': 'Search {n} services…',
    'cat.resultsFor': '{n} results for “{q}”',
    'cat.resultFor': '{n} result for “{q}”',
    'cat.noMatch': 'No services matched. Try “certificate”, “pension”, “licence”…',
    'cat.servicesCount': '{n} services',
    'cat.live': '{n} live',
    'cat.proposed': '{n} proposed',
    'cat.serviceOne': '{n} service',
    'cat.serviceMany': '{n} services',
    'cat.back': 'Back to all life stages',
    'cat.backHome': 'Back to Home',

    'short.A': 'Birth & Childhood',
    'short.B': 'Education & Learning',
    'short.C': 'Jobs & Livelihood',
    'short.H': 'Health & Wellness',
    'short.F': 'Land & Property',
    'short.K': 'Welfare & Support',

    'stat.total': 'Life events mapped',
    'stat.avail': 'Live on MeeSeva',
    'stat.partial': 'Partially available',
    'stat.new': 'New services proposed',
    'stat.central': 'Central govt. services',

    'band.available.title': 'Live on MeeSeva today',
    'band.available.sub': 'Citizens can apply for these now.',
    'band.partial.title': 'Partially available',
    'band.partial.sub': 'Exists on a linked state portal, not yet a seamless MeeSeva service.',
    'band.new.title': 'New service proposed',
    'band.new.sub': 'The gap items, no MeeSeva service today. The real opportunity.',
    'band.central.title': 'Central Government service',
    'band.central.sub': 'Delivered by Govt. of India, shown for a complete life picture.',

    'chip.available': 'Available',
    'chip.partial': 'Partially available',
    'chip.new': 'New proposed',
    'chip.central': 'Central Govt.',

    'footer.desc':
      "The official single-window portal of the Government of Telangana, reimagined around the citizen's life.",
    'footer.explore': 'Explore',
    'footer.link.lifeServices': 'Life Services',
    'footer.link.centres': 'MeeSeva Centres',
    'footer.link.grievances': 'Grievances',
    'footer.contact': 'Contact',
    'footer.hours': 'Mon to Fri · 8am to 6pm',
    'footer.copyright': '© 2026 MeeSeva, Government of Telangana.',
    'footer.meta': 'Life Services framework · v2 mapping · 322 events · 33 departments',

    'statsviz.title': 'From mapping to delivery, the real picture.',
    'statsviz.subtitle':
      '322 life events mapped across 33 departments. Here is how many citizens can access today versus the gap still to close.',
    'statsviz.tooltip': 'Biggest opportunity',

    'consent.title': 'Pull My Data',
    'consent.close': 'Close',
    'consent.login.h': 'Log in to MeeSeva',
    'consent.login.p': 'Verify your identity to securely pull your existing records.',
    'consent.login.btn': 'Verify & Continue →',
    'consent.login.user': 'Username / MeeSeva ID',
    'consent.login.userPh': 'e.g. ramesh.kumar',
    'consent.login.pwd': 'Password',
    'consent.login.pwdPh': 'Enter your password',
    'consent.login.show': 'Show password',
    'consent.login.hide': 'Hide password',
    'consent.login.err': 'Enter both your username and password to continue.',
    'consent.login.forgot': 'Forgot password?',
    'consent.login.register': 'New user? Register',

    /* citizen, aadhaar + otp */
    'login.method.aadhaar': 'Aadhaar + OTP',
    'login.method.password': 'Username & Password',
    'login.aadhaar.label': 'Aadhaar number',
    'login.aadhaar.ph': '1234 5678 9012',
    'login.aadhaar.send': 'Send OTP →',
    'login.aadhaar.err': 'Enter your 12-digit Aadhaar number.',
    'login.otp.label': 'OTP sent to your Aadhaar-linked mobile',
    'login.otp.ph': '6-digit OTP',
    'login.otp.sent': 'OTP sent to the mobile registered with Aadhaar ending {n}.',
    'login.otp.err': 'Enter the 6-digit OTP.',
    'login.otp.resend': 'Resend OTP',
    'login.otp.change': 'Change Aadhaar number',
    'login.aadhaar.why': 'Aadhaar authentication lets MeeSeva pull your records and certificates in one step.',
    'login.ageRule':
      'Aadhaar records biometrics only from age {n}, so MeeSeva issues an account from that age, citizens {n} and above log in with their own username and password. Children under {n} have no login of their own and are carried on a family profile (FSC).',

    /* dashboard console */
    'dash.sidebarLabel': 'Dashboard sections',
    'dash.menu': 'Menu',
    'dash.allServices': 'ALL SERVICES',
    'dash.unavailable': 'Not available in this build',
    'dash.onRecord': 'Already on your record',
    'dash.nav.home': 'Home',
    'dash.nav.profile': 'User Profile',
    'dash.nav.allServices': 'All Services',
    'dash.nav.downloads': 'Downloads',
    'dash.nav.notifications': 'Notifications',
    'dash.nav.contact': 'Contact Us',
    'dash.nav.feedback': 'Feedback',
    'dash.nav.bank': 'Bank Account Details',
    'dash.tile.favourites': 'Favourites',
    'dash.tile.applications': 'Application Submissions',
    'dash.tile.bookings': 'Bookings',
    'dash.tile.certificates': 'Certificates',
    'dash.tile.family': 'Family Members',
    'dash.tile.land': 'Land & Property',
    'dash.tile.education': 'Education',
    'dash.tile.fee': 'Fee Payments',
    'dash.tile.wallet': 'T-Wallet',
    'dash.tile.utility': 'Utility Bill Payments',
    'dash.tile.receipts': 'Receipts',
    'dash.tile.reports': 'Reports',
    'dash.tile.others': 'Others',

    /* profile */
    'profile.title': 'My MeeSeva Profile',
    'profile.dashboard': 'My Dashboard',
    'profile.back': 'Back to Home',
    'profile.logout': 'Log out',
    'profile.loggedInAadhaar': 'Signed in with Aadhaar OTP',
    'profile.loggedInPassword': 'Signed in with username & password',
    'profile.section.identity': 'Identity & demographics',
    'profile.section.certificates': 'Certificates on record',
    'profile.section.land': 'Land & property',
    'profile.section.family': 'Family members (FSC)',
    'profile.section.applications': 'Past applications & payments',
    'profile.f.name': 'Full name',
    'profile.f.dob': 'Date of birth',
    'profile.f.gender': 'Gender',
    'profile.f.mobile': 'Registered mobile',
    'profile.f.address': 'Address',
    'profile.f.aadhaar': 'Aadhaar',
    'profile.f.meesevaId': 'MeeSeva ID',
    'profile.f.fsc': 'Family Security Card',
    'profile.gender.male': 'Male',
    'profile.empty.family': 'No family members added yet.',

    /* FSC, add family */
    'fsc.add': 'Add family member',
    'fsc.addTitle': 'Add a family member to this FSC',
    'fsc.name': 'Full name',
    'fsc.namePh': 'As printed on Aadhaar',
    'fsc.relation': 'Relation',
    'fsc.dob': 'Date of birth',
    'fsc.aadhaar': 'Aadhaar number (optional)',
    'fsc.aadhaarPh': 'XXXX XXXX 0000',
    'fsc.save': 'Add to family',
    'fsc.cancel': 'Cancel',
    'fsc.remove': 'Remove',
    'fsc.err': 'Enter a name and date of birth.',
    'fsc.errFuture': 'Date of birth cannot be in the future.',
    'fsc.age': '{n} yrs',
    'fsc.ageUnder1': 'Under 1 yr',
    'fsc.ownLogin': 'Own MeeSeva login',
    'fsc.ownLoginNote': 'Aged {n} or above: MeeSeva issues a username and password for this member.',
    'fsc.linked': 'Linked to this profile',
    'fsc.linkedNote': 'Under {n}, no login of their own; services are applied for through this profile.',
    'fsc.rel.spouse': 'Spouse',
    'fsc.rel.son': 'Son',
    'fsc.rel.daughter': 'Daughter',
    'fsc.rel.father': 'Father',
    'fsc.rel.mother': 'Mother',
    'fsc.rel.other': 'Other',
    'consent.consent.h': 'Your consent to pull data',
    'consent.consent.p1': 'To auto-fill',
    'consent.consent.p2': 'MeeSeva will fetch the records you allow below from the existing MeeSeva database.',
    'consent.consent.thisService': 'this service',
    'consent.item1.t': 'Identity & demographics',
    'consent.item1.s': 'Name, DOB, gender, address, photo',
    'consent.item2.t': 'Certificates on record',
    'consent.item2.s': 'Caste, income, residence, birth certificates',
    'consent.item3.t': 'Land & property records',
    'consent.item3.s': 'Pattadhar passbook, property tax ID',
    'consent.item4.t': 'Family members',
    'consent.item4.s': 'Linked family / ration card members',
    'consent.item5.t': 'Past applications & payments',
    'consent.item5.s': 'Your MeeSeva transaction history',
    'consent.consent.note': 'Consent is purpose-limited, time-stamped and revocable, you control what is shared, every time.',
    'consent.consent.btn': 'I Consent: Pull My Data →',
    'consent.fetch.h': 'Securely fetching your records…',
    'consent.fetch.p': 'Reading from the MeeSeva citizen database',
    'consent.fetch.l1': 'Verifying consent token',
    'consent.fetch.l2': 'Reading identity & demographics',
    'consent.fetch.l3': 'Fetching certificates on record',
    'consent.fetch.l4': 'Linking land & property records',
    'consent.fetch.l5': 'Assembling your profile',
    'consent.done.h': 'Your data is ready',
    'consent.done.p': 'Pulled in seconds, no forms, no re-typing.',
    'consent.done.name': 'Ramesh Kumar',
    'consent.done.sub': 'MeeSeva ID ····4129 · Hyderabad',
    'consent.done.dob': 'Date of birth',
    'consent.done.dobV': '14 Aug 1988',
    'consent.done.caste': 'Caste certificate',
    'consent.done.income': 'Income certificate',
    'consent.done.patta': 'Pattadhar passbook',
    'consent.done.pattaV': 'Kolanupaka · 1.2 ac',
    'consent.tag.verified': '✓ verified',
    'consent.tag.onRecord': '✓ on record',
    'consent.tag.linked': '✓ linked',
    'consent.autofill': 'Auto-filled: {s}',
    'consent.af.name': 'Applicant name',
    'consent.af.addr': 'Address',
    'consent.af.addrV': 'from record',
    'consent.af.docs': 'Supporting certificates',
    'consent.af.docsV': 'attached automatically',
    'consent.af.need': 'You need to add',
    'consent.af.needV': 'nothing, just submit',
    'consent.done.continue': 'Continue to Application →',
    'consent.done.done': 'Done',
    'consent.done.whatsapp': 'Continue on WhatsApp',
  },
  te: {
    'util.callOn': 'కాల్ చేయండి:',
    'util.hours': 'పని వేళలు: సోమ నుండి శుక్ర, ఉ.8.00 నుండి సా.6.00',
    'util.council': 'కౌన్సిల్',
    'util.vacancies': 'ఖాళీలు',
    'util.grievances': 'ఫిర్యాదులు',

    'a11y.title': 'ప్రాప్యత సెట్టింగ్‌లు',
    'a11y.skip': 'ప్రధాన కంటెంట్‌కు వెళ్లండి',
    'a11y.textSize': 'అక్షర పరిమాణం',
    'a11y.textDefault': 'సాధారణ అక్షర పరిమాణం',
    'a11y.textLarge': 'పెద్ద అక్షర పరిమాణం',
    'a11y.themeSwitch': 'డార్క్ థీమ్',
    'a11y.themeToDark': 'డార్క్ థీమ్‌కు మార్చండి',
    'a11y.themeToLight': 'లైట్ థీమ్‌కు మార్చండి',
    'a11y.language': 'భాష',

    'nav.home': 'హోమ్',
    'nav.lifeServices': 'జీవన సేవలు',
    'nav.centres': 'కేంద్రాలు',
    'nav.contact': 'సంప్రదించండి',

    'cta.login': 'లాగిన్ / నమోదు',
    'cta.myProfile': 'నా ప్రొఫైల్',

    'leader.cm.role': 'గౌరవ ముఖ్యమంత్రి',
    'leader.cm.name': 'శ్రీ ఎ. రేవంత్ రెడ్డి',
    'leader.it.role': 'ఐటీ శాఖ మంత్రి',
    'leader.it.name': 'శ్రీ డి. శ్రీధర్ బాబు',

    'hero.badge': 'మీ జీవితం చుట్టూ పునఃరూపకల్పన',
    'hero.title': 'మీ జీవితం చుట్టూ వ్యవస్థీకృతమైన ప్రభుత్వ సేవలు.',
    'hero.subtitle':
      'శాఖల చుట్టూ వెతకడం ఆపండి. జననం, పాఠశాల, ఉద్యోగం, ఇల్లు, ఆరోగ్యం మరియు మరెన్నో, జీవితంలోని ప్రతి క్షణానికి కావలసినవన్నీ ఒకే చోట కనుగొనండి.',
    'hero.searchPlaceholder': '{n} జీవన సేవలను వెతకండి, ఉదా. జనన ధృవీకరణ పత్రం, పింఛను, డ్రైవింగ్ లైసెన్స్…',
    'hero.searchBtn': 'వెతకండి',
    'hero.bandText': 'తెలంగాణ అంతటా జీవించడం, పని చేయడం మరియు సేవలను పొందడం కోసం అధికారిక సింగిల్-విండో మార్గదర్శిని.',
    'hero.exploreAll': 'మొత్తం 15 జీవన దశలను అన్వేషించండి',
    'hero.titleA': 'ఒకే పోర్టల్,',
    'hero.titleB': 'ప్రతి సేవ.',
    'hero.chip.live': 'లైవ్',
    'hero.stat.services': 'జీవన సేవలు',
    'hero.stat.stages': 'జీవన దశలు',
    'hero.stat.online': 'నేడు ఆన్‌లైన్‌లో అందుబాటులో',
    'hero.stat.access': 'పోర్టల్ యాక్సెస్',
    'hero.stat.lang': 'మద్దతు గల భాషలు',

    'centres.eyebrow': 'నేరుగా ఎక్కడికి వెళ్లాలి',
    'centres.title': 'తెలంగాణ అంతటా అధీకృత సేవా ప్రదాతలు.',
    'centres.subtitle':
      'ప్రతి జిల్లాలోని అధీకృత కేంద్రాల ద్వారా మీసేవ అందించబడుతుంది. జిల్లా మరియు ఆపరేటర్ విభాగం వారీగా అధీకృత సేవా ప్రదాతల సంఖ్య దిగువన ఉంది.',
    'centres.stat.total': 'అధీకృత కేంద్రాలు',
    'centres.stat.districts': 'జిల్లాలు',
    'centres.searchPlaceholder': 'జిల్లాను వెతకండి…',
    'centres.clear': 'వెతుకులాట తొలగించు',
    'centres.showing': '{total} జిల్లాల్లో {n} చూపిస్తోంది',
    'centres.allDistricts': 'మొత్తం {n} జిల్లాలు',
    'centres.noMatch': 'ఆ వెతుకులాటకు ఏ జిల్లా సరిపోలలేదు.',
    'centres.col.sno': 'క్ర.సం',
    'centres.col.district': 'జిల్లా',
    'centres.total': 'మొత్తం',
    'centres.subtotal': 'ఉప మొత్తం',
    'centres.source':
      'మూలం: తెలంగాణ ప్రభుత్వ అధికారిక మీసేవ పోర్టల్‌లో ప్రచురించిన అధీకృత సేవా ప్రదాతల జాబితా. GOVT, TSTS, TSONLINE మరియు OSS అనేవి ఆ జాబితాలో ఉపయోగించిన ఆపరేటర్ విభాగాలు.',

    'cat.eyebrow': 'మీ జీవితం చుట్టూ వ్యవస్థీకృతం',
    'cat.title': 'జీవన దశ ద్వారా సేవలను కనుగొనండి.',
    'cat.searchPlaceholder': '{n} సేవలను వెతకండి…',
    'cat.resultsFor': '“{q}” కోసం {n} ఫలితాలు',
    'cat.resultFor': '“{q}” కోసం {n} ఫలితం',
    'cat.noMatch': 'ఏ సేవలూ సరిపోలలేదు. “ధృవీకరణ పత్రం”, “పింఛను”, “లైసెన్స్”… ప్రయత్నించండి.',
    'cat.servicesCount': '{n} సేవలు',
    'cat.live': '{n} ప్రత్యక్షం',
    'cat.proposed': '{n} ప్రతిపాదితం',
    'cat.serviceOne': '{n} సేవ',
    'cat.serviceMany': '{n} సేవలు',
    'cat.back': 'అన్ని జీవన దశలకు తిరిగి వెళ్లండి',
    'cat.backHome': 'హోమ్‌కు తిరిగి',

    'short.A': 'జననం & బాల్యం',
    'short.B': 'విద్య & అభ్యాసం',
    'short.C': 'ఉద్యోగాలు & జీవనోపాధి',
    'short.H': 'ఆరోగ్యం & క్షేమం',
    'short.F': 'భూమి & ఆస్తి',
    'short.K': 'సంక్షేమం & మద్దతు',

    'stat.total': 'మ్యాప్ చేయబడిన జీవన ఘటనలు',
    'stat.avail': 'మీసేవలో ప్రత్యక్షం',
    'stat.partial': 'పాక్షికంగా అందుబాటులో',
    'stat.new': 'ప్రతిపాదిత కొత్త సేవలు',
    'stat.central': 'కేంద్ర ప్రభుత్వ సేవలు',

    'band.available.title': 'నేడు మీసేవలో ప్రత్యక్షం',
    'band.available.sub': 'పౌరులు వీటికి ఇప్పుడు దరఖాస్తు చేసుకోవచ్చు.',
    'band.partial.title': 'పాక్షికంగా అందుబాటులో',
    'band.partial.sub': 'అనుసంధానిత రాష్ట్ర పోర్టల్‌లో ఉంది, ఇంకా సంపూర్ణ మీసేవ సేవ కాదు.',
    'band.new.title': 'ప్రతిపాదిత కొత్త సేవ',
    'band.new.sub': 'అంతరం ఉన్న అంశాలు, నేడు మీసేవ సేవ లేదు. నిజమైన అవకాశం.',
    'band.central.title': 'కేంద్ర ప్రభుత్వ సేవ',
    'band.central.sub': 'భారత ప్రభుత్వం అందిస్తుంది, సంపూర్ణ జీవన చిత్రం కోసం చూపబడింది.',

    'chip.available': 'అందుబాటులో',
    'chip.partial': 'పాక్షికం',
    'chip.new': 'ప్రతిపాదితం',
    'chip.central': 'కేంద్రం',

    'footer.desc': 'తెలంగాణ ప్రభుత్వం యొక్క అధికారిక సింగిల్-విండో పోర్టల్, పౌరుని జీవితం చుట్టూ పునఃరూపకల్పన చేయబడింది.',
    'footer.explore': 'అన్వేషించండి',
    'footer.link.lifeServices': 'జీవన సేవలు',
    'footer.link.centres': 'మీసేవ కేంద్రాలు',
    'footer.link.grievances': 'ఫిర్యాదులు',
    'footer.contact': 'సంప్రదించండి',
    'footer.hours': 'సోమ నుండి శుక్ర · ఉ.8 నుండి సా.6',
    'footer.copyright': '© 2026 మీసేవ, తెలంగాణ ప్రభుత్వం.',
    'footer.meta': 'జీవన సేవల ఫ్రేమ్‌వర్క్ · v2 మ్యాపింగ్ · 322 ఘటనలు · 33 శాఖలు',


    'statsviz.title': 'మ్యాపింగ్ నుండి డెలివరీ వరకు, నిజమైన చిత్రం.',
    'statsviz.subtitle':
      '33 శాఖల్లో 322 జీవన ఘటనలు మ్యాప్ చేయబడ్డాయి. నేడు పౌరులు ఎన్నింటిని పొందగలరో, ఇంకా పూడ్చాల్సిన అంతరం ఎంతో ఇక్కడ ఉంది.',
    'statsviz.tooltip': 'అతిపెద్ద అవకాశం',

    'consent.title': 'నా డేటాను పొందండి',
    'consent.close': 'మూసివేయండి',
    'consent.login.h': 'మీసేవలో లాగిన్ అవ్వండి',
    'consent.login.p': 'మీ ప్రస్తుత రికార్డులను సురక్షితంగా పొందడానికి మీ గుర్తింపును ధృవీకరించండి.',
    'consent.login.btn': 'ధృవీకరించి కొనసాగండి →',
    'consent.login.user': 'యూజర్ నేమ్ / మీసేవ ID',
    'consent.login.userPh': 'ఉదా. ramesh.kumar',
    'consent.login.pwd': 'పాస్‌వర్డ్',
    'consent.login.pwdPh': 'మీ పాస్‌వర్డ్‌ను నమోదు చేయండి',
    'consent.login.show': 'పాస్‌వర్డ్ చూపించు',
    'consent.login.hide': 'పాస్‌వర్డ్ దాచు',
    'consent.login.err': 'కొనసాగడానికి యూజర్ నేమ్ మరియు పాస్‌వర్డ్ రెండింటినీ నమోదు చేయండి.',
    'consent.login.forgot': 'పాస్‌వర్డ్ మర్చిపోయారా?',
    'consent.login.register': 'కొత్త వినియోగదారునా? నమోదు చేసుకోండి',


    'login.method.aadhaar': 'ఆధార్ + OTP',
    'login.method.password': 'యూజర్ నేమ్ & పాస్‌వర్డ్',
    'login.aadhaar.label': 'ఆధార్ నంబర్',
    'login.aadhaar.ph': '1234 5678 9012',
    'login.aadhaar.send': 'OTP పంపండి →',
    'login.aadhaar.err': 'మీ 12 అంకెల ఆధార్ నంబర్‌ను నమోదు చేయండి.',
    'login.otp.label': 'ఆధార్‌తో అనుసంధానమైన మొబైల్‌కు పంపిన OTP',
    'login.otp.ph': '6 అంకెల OTP',
    'login.otp.sent': '{n}తో ముగిసే ఆధార్‌కు నమోదైన మొబైల్‌కు OTP పంపబడింది. (డెమో: ఏవైనా 6 అంకెలు నమోదు చేయండి.)',
    'login.otp.err': '6 అంకెల OTPని నమోదు చేయండి.',
    'login.otp.resend': 'OTP మళ్లీ పంపండి',
    'login.otp.change': 'ఆధార్ నంబర్ మార్చండి',
    'login.aadhaar.why': 'ఆధార్ ధృవీకరణ ద్వారా మీసేవ మీ రికార్డులు మరియు ధృవపత్రాలను ఒకే దశలో పొందగలదు.',
    'login.ageRule':
      'ఆధార్ {n} సంవత్సరాల వయసు నుండే బయోమెట్రిక్స్ నమోదు చేస్తుంది, కాబట్టి ఆ వయసు నుండి మీసేవ సొంత ఖాతాను ఇస్తుంది, {n} సంవత్సరాలు మరియు అంతకంటే ఎక్కువ వయసున్న పౌరులు తమ యూజర్ నేమ్ మరియు పాస్‌వర్డ్‌తో లాగిన్ అవుతారు. {n} సంవత్సరాల లోపు పిల్లలకు సొంత లాగిన్ ఉండదు, వారు కుటుంబ ప్రొఫైల్ (FSC)లో ఉంటారు.',


    'dash.sidebarLabel': 'డాష్‌బోర్డ్ విభాగాలు',
    'dash.menu': 'మెనూ',
    'dash.allServices': 'అన్ని సేవలు',
    'dash.unavailable': 'ఈ వెర్షన్‌లో అందుబాటులో లేదు',
    'dash.onRecord': 'ఇప్పటికే మీ రికార్డులో ఉంది',
    'dash.nav.home': 'హోమ్',
    'dash.nav.profile': 'యూజర్ ప్రొఫైల్',
    'dash.nav.allServices': 'అన్ని సేవలు',
    'dash.nav.downloads': 'డౌన్‌లోడ్‌లు',
    'dash.nav.notifications': 'నోటిఫికేషన్‌లు',
    'dash.nav.contact': 'సంప్రదించండి',
    'dash.nav.feedback': 'అభిప్రాయం',
    'dash.nav.bank': 'బ్యాంక్ ఖాతా వివరాలు',
    'dash.tile.favourites': 'ఇష్టమైనవి',
    'dash.tile.applications': 'దరఖాస్తు సమర్పణలు',
    'dash.tile.bookings': 'బుకింగ్‌లు',
    'dash.tile.certificates': 'ధృవపత్రాలు',
    'dash.tile.family': 'కుటుంబ సభ్యులు',
    'dash.tile.land': 'భూమి & ఆస్తి',
    'dash.tile.education': 'విద్య',
    'dash.tile.fee': 'ఫీజు చెల్లింపులు',
    'dash.tile.wallet': 'టీ-వాలెట్',
    'dash.tile.utility': 'యుటిలిటీ బిల్లు చెల్లింపులు',
    'dash.tile.receipts': 'రసీదులు',
    'dash.tile.reports': 'నివేదికలు',
    'dash.tile.others': 'ఇతరాలు',

    'profile.title': 'నా మీసేవ ప్రొఫైల్',
    'profile.dashboard': 'నా డాష్‌బోర్డ్',
    'profile.back': 'హోమ్‌కు తిరిగి',
    'profile.logout': 'లాగ్ అవుట్',
    'profile.loggedInAadhaar': 'ఆధార్ OTPతో సైన్ ఇన్ అయ్యారు',
    'profile.loggedInPassword': 'యూజర్ నేమ్ & పాస్‌వర్డ్‌తో సైన్ ఇన్ అయ్యారు',
    'profile.section.identity': 'గుర్తింపు & వివరాలు',
    'profile.section.certificates': 'రికార్డులోని ధృవపత్రాలు',
    'profile.section.land': 'భూమి & ఆస్తి',
    'profile.section.family': 'కుటుంబ సభ్యులు (FSC)',
    'profile.section.applications': 'గత దరఖాస్తులు & చెల్లింపులు',
    'profile.f.name': 'పూర్తి పేరు',
    'profile.f.dob': 'పుట్టిన తేదీ',
    'profile.f.gender': 'లింగం',
    'profile.f.mobile': 'నమోదిత మొబైల్',
    'profile.f.address': 'చిరునామా',
    'profile.f.aadhaar': 'ఆధార్',
    'profile.f.meesevaId': 'మీసేవ ID',
    'profile.f.fsc': 'కుటుంబ భద్రతా కార్డు',
    'profile.gender.male': 'పురుషుడు',
    'profile.empty.family': 'ఇంకా కుటుంబ సభ్యులు ఎవరూ జోడించబడలేదు.',

    'fsc.add': 'కుటుంబ సభ్యుడిని జోడించండి',
    'fsc.addTitle': 'ఈ FSCకి కుటుంబ సభ్యుడిని జోడించండి',
    'fsc.name': 'పూర్తి పేరు',
    'fsc.namePh': 'ఆధార్‌లో ఉన్న విధంగా',
    'fsc.relation': 'సంబంధం',
    'fsc.dob': 'పుట్టిన తేదీ',
    'fsc.aadhaar': 'ఆధార్ నంబర్ (ఐచ్ఛికం)',
    'fsc.aadhaarPh': 'XXXX XXXX 0000',
    'fsc.save': 'కుటుంబంలో చేర్చండి',
    'fsc.cancel': 'రద్దు చేయండి',
    'fsc.remove': 'తొలగించండి',
    'fsc.err': 'పేరు మరియు పుట్టిన తేదీని నమోదు చేయండి.',
    'fsc.errFuture': 'పుట్టిన తేదీ భవిష్యత్తులో ఉండకూడదు.',
    'fsc.age': '{n} సం.',
    'fsc.ageUnder1': '1 సం. లోపు',
    'fsc.ownLogin': 'సొంత మీసేవ లాగిన్',
    'fsc.ownLoginNote': '{n} సంవత్సరాలు లేదా అంతకంటే ఎక్కువ, ఈ సభ్యునికి మీసేవ యూజర్ నేమ్ మరియు పాస్‌వర్డ్ ఇస్తుంది.',
    'fsc.linked': 'ఈ ప్రొఫైల్‌కు అనుసంధానం',
    'fsc.linkedNote': '{n} సంవత్సరాల లోపు, సొంత లాగిన్ ఉండదు; సేవలు ఈ ప్రొఫైల్ ద్వారా దరఖాస్తు చేయబడతాయి.',
    'fsc.rel.spouse': 'జీవిత భాగస్వామి',
    'fsc.rel.son': 'కుమారుడు',
    'fsc.rel.daughter': 'కుమార్తె',
    'fsc.rel.father': 'తండ్రి',
    'fsc.rel.mother': 'తల్లి',
    'fsc.rel.other': 'ఇతర',
    'consent.consent.h': 'డేటాను పొందడానికి మీ సమ్మతి',
    'consent.consent.p1': 'ఆటో-ఫిల్ చేయడానికి',
    'consent.consent.p2': 'మీరు దిగువ అనుమతించిన రికార్డులను మీసేవ ప్రస్తుత డేటాబేస్ నుండి పొందుతుంది.',
    'consent.consent.thisService': 'ఈ సేవ',
    'consent.item1.t': 'గుర్తింపు & జనాభా వివరాలు',
    'consent.item1.s': 'పేరు, పుట్టిన తేదీ, లింగం, చిరునామా, ఫోటో',
    'consent.item2.t': 'రికార్డులో ఉన్న ధృవీకరణ పత్రాలు',
    'consent.item2.s': 'కులం, ఆదాయం, నివాసం, జనన ధృవీకరణ పత్రాలు',
    'consent.item3.t': 'భూమి & ఆస్తి రికార్డులు',
    'consent.item3.s': 'పట్టాదారు పాస్‌బుక్, ఆస్తి పన్ను ఐడీ',
    'consent.item4.t': 'కుటుంబ సభ్యులు',
    'consent.item4.s': 'అనుసంధానిత కుటుంబ / రేషన్ కార్డు సభ్యులు',
    'consent.item5.t': 'గత దరఖాస్తులు & చెల్లింపులు',
    'consent.item5.s': 'మీ మీసేవ లావాదేవీల చరిత్ర',
    'consent.consent.note': 'సమ్మతి నిర్దిష్ట-ప్రయోజనం, సమయ-ముద్రితం మరియు ఉపసంహరించదగినది, ప్రతిసారి ఏమి పంచుకోవాలో మీరే నియంత్రిస్తారు.',
    'consent.consent.btn': 'నేను సమ్మతిస్తున్నాను, నా డేటాను పొందండి →',
    'consent.fetch.h': 'మీ రికార్డులను సురక్షితంగా పొందుతోంది…',
    'consent.fetch.p': 'మీసేవ పౌర డేటాబేస్ నుండి చదువుతోంది',
    'consent.fetch.l1': 'సమ్మతి టోకెన్‌ను ధృవీకరిస్తోంది',
    'consent.fetch.l2': 'గుర్తింపు & జనాభా వివరాలను చదువుతోంది',
    'consent.fetch.l3': 'రికార్డులో ఉన్న ధృవీకరణ పత్రాలను పొందుతోంది',
    'consent.fetch.l4': 'భూమి & ఆస్తి రికార్డులను అనుసంధానిస్తోంది',
    'consent.fetch.l5': 'మీ ప్రొఫైల్‌ను సిద్ధం చేస్తోంది',
    'consent.done.h': 'మీ డేటా సిద్ధంగా ఉంది',
    'consent.done.p': 'సెకన్లలో పొందబడింది, ఫారాలు లేవు, మళ్లీ టైప్ చేయడం లేదు.',
    'consent.done.name': 'రమేష్ కుమార్',
    'consent.done.sub': 'మీసేవ ఐడీ ····4129 · హైదరాబాద్',
    'consent.done.dob': 'పుట్టిన తేదీ',
    'consent.done.dobV': '14 ఆగస్టు 1988',
    'consent.done.caste': 'కుల ధృవీకరణ పత్రం',
    'consent.done.income': 'ఆదాయ ధృవీకరణ పత్రం',
    'consent.done.patta': 'పట్టాదారు పాస్‌బుక్',
    'consent.done.pattaV': 'కొలనుపాక · 1.2 ఎకరాలు',
    'consent.tag.verified': '✓ ధృవీకరించబడింది',
    'consent.tag.onRecord': '✓ రికార్డులో ఉంది',
    'consent.tag.linked': '✓ అనుసంధానించబడింది',
    'consent.autofill': 'ఆటో-ఫిల్ చేయబడింది: {s}',
    'consent.af.name': 'దరఖాస్తుదారు పేరు',
    'consent.af.addr': 'చిరునామా',
    'consent.af.addrV': 'రికార్డు నుండి',
    'consent.af.docs': 'సహాయక ధృవీకరణ పత్రాలు',
    'consent.af.docsV': 'స్వయంచాలకంగా జతచేయబడ్డాయి',
    'consent.af.need': 'మీరు జోడించాల్సినది',
    'consent.af.needV': 'ఏమీ లేదు, సమర్పించండి',
    'consent.done.continue': 'దరఖాస్తుకు కొనసాగండి →',
    'consent.done.done': 'పూర్తయింది',
    'consent.done.whatsapp': 'WhatsAppలో కొనసాగించండి',
  },
}

/* Category names + taglines, keyed by category id */
const CAT_TE: Record<string, { name: string; tag: string }> = {
  A: { name: 'జననం & బాల్యం', tag: 'ప్రసవం నుండి అంగన్‌వాడీ వరకు, కొత్త తల్లిదండ్రులకు కావలసినవన్నీ.' },
  B: { name: 'విద్య & అభ్యాసం', tag: 'స్కాలర్‌షిప్‌లు, ధృవీకరణ పత్రాలు, ప్రవేశాలు మరియు పరీక్ష సేవలు.' },
  C: { name: 'ఉద్యోగం & జీవనోపాధి', tag: 'ఉద్యోగాలు, నైపుణ్యాభివృద్ధి, లైసెన్సులు మరియు జీవనోపాధి మద్దతు.' },
  D: { name: 'కుటుంబం & సంతాన పోషణ', tag: 'వివాహం, కుటుంబ సంక్షేమం మరియు సంతాన పోషణ దశలు.' },
  E: { name: 'గృహం & ఆస్తి', tag: 'భవన అనుమతులు, ఆస్తి పన్ను, యుటిలిటీలు.' },
  F: { name: 'భూమి & రెవెన్యూ రికార్డులు', tag: 'పట్టాదారు పాస్‌బుక్, మ్యుటేషన్, ఆర్‌ఓఆర్, భూ రికార్డులు.' },
  G: { name: 'వ్యవసాయం & అనుబంధ', tag: 'వ్యవసాయం, పశుసంవర్ధకం మరియు మత్స్య మద్దతు.' },
  H: { name: 'ఆరోగ్యం & క్షేమం', tag: 'నమోదు, స్క్రీనింగ్, బీమా మరియు సంరక్షణ.' },
  I: { name: 'వాహనాలు & రవాణా', tag: 'డ్రైవింగ్ లైసెన్స్, రిజిస్ట్రేషన్ మరియు పర్మిట్లు.' },
  J: { name: 'పౌరసత్వం & గుర్తింపు', tag: 'ఆధార్, పాన్, ధృవీకరణ పత్రాలు మరియు ప్రధాన పత్రాలు.' },
  K: { name: 'సంక్షేమం & సామాజిక భద్రత', tag: 'పింఛన్లు, రేషన్ మరియు సామాజిక రక్షణ.' },
  L: { name: 'ఎక్సైజ్ & కల్లు', tag: 'మద్యం, కల్లు మరియు ఎక్సైజ్ లైసెన్సులు.' },
  M: { name: 'పర్యాటకం, సంస్కృతి & క్రీడలు', tag: 'తీర్థయాత్ర, సంస్కృతి, విశ్రాంతి మరియు క్రీడలు.' },
  N: { name: 'ఫిర్యాదు & న్యాయం', tag: 'ఫిర్యాదులు, న్యాయ సహాయం మరియు వినియోగదారుల పరిష్కారం.' },
  O: { name: 'జీవితాంతం & వారసత్వం', tag: 'మరణ నమోదు, వారసత్వం మరియు వారసత్వ విషయాలు.' },
}

/* ---------------------------------------------------------------- context */

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string, vars?: Record<string, string | number>) => string
}

const LanguageContext = createContext<Ctx | null>(null)

function fill(str: string, vars?: Record<string, string | number>) {
  if (!vars) return str
  return str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`))
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = (typeof localStorage !== 'undefined' && localStorage.getItem('meeseva-lang')) as Lang | null
    if (saved === 'en' || saved === 'te') setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('meeseva-lang', l)
    } catch {
      /* ignore */
    }
  }

  const t = (key: string, vars?: Record<string, string | number>) => {
    const s = UI[lang][key] ?? UI.en[key] ?? key
    return fill(s, vars)
  }

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}

/* ---------------------------------------------------------------- catalogue helpers */

/** Translate a category's name for the active language. */
export function catName(lang: Lang, id: string, en: string) {
  return lang === 'te' ? CAT_TE[id]?.name ?? en : en
}
export function catTag(lang: Lang, id: string, en: string) {
  return lang === 'te' ? CAT_TE[id]?.tag ?? en : en
}
/** Translate a department name (falls back to English when unmapped). */
export function tDept(lang: Lang, en: string) {
  return lang === 'te' ? DEPT_TE[en] ?? en : en
}
/** Translate a per-service field by serial number (falls back to English). */
export function tService(lang: Lang, sl: string, field: 'event' | 'service' | 'trigger', en: string) {
  if (lang !== 'te') return en
  const row = SERVICE_TE[sl]
  const key = field === 'event' ? 'e' : field === 'service' ? 's' : 'r'
  return (row && row[key as keyof typeof row]) || en
}
