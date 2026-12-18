/* Fresh, local practice missions. Each difficulty has its own bank and every
   replay shuffles a different selection, so Scout never serves one fixed set. */
(() => {
  const phish = (id, kind, from, subj, body) => {
    if (kind === 'phish' && !body.includes('{{')) body = body.replace(/https?:\/\/[^\s]+|[\w-]+(?:_[\w-]+)*\.(?:exe|scr|apk|msi|chm|js)|passwords?|backup codes?|MFA codes?|verification code|gift cards?|bank account|bank details|card number|CVV|recovery-phone|administrator|Enable Content/gi, text => `{{${text}|This request or destination needs independent verification before you trust it.}}`);
    return { id, kind, from, subj, body };
  };
  const flag = (text, why) => `{{${text}|${why}}}`;
  const banks = { phish: {}, sites: {}, chat: {}, mal: {} };
  const runs = Object.create(null);

  banks.phish.easy = [
    phish('e-prize', 'phish', flag('winner@free-prizes.top', 'A free-prize domain is not a real company.'), flag('YOU WON $1,000,000!', 'Unexpected prizes are bait.'), `Congratulations! ${flag('Claim your prize now', 'Urgency pushes you to act without checking.')} by sending your ${flag('card number and PIN', 'Never share card details or a PIN.')} at ${flag('http://million-win.top/claim', 'This suspicious link is not a trusted website.')}`),
    phish('e-bank', 'phish', flag('security@bank-account-alert.xyz', 'This is not a real bank domain.'), flag('ACCOUNT BLOCKED TODAY', 'Threats are used to create panic.'), `${flag('Dear Customer', 'A real bank normally addresses you by name.')}, verify your login and OTP at ${flag('http://secure-bank-login.xyz', 'The lookalike address is designed to steal credentials.')} within ${flag('10 minutes', 'An artificial deadline pressures you.')}.`),
    phish('e-library', 'legit', 'Riverside Library <news@riversidelibrary.org>', 'Your reading list is ready', 'Hello Alex, the reading list you requested is available in your library account. Sign in using the bookmark you normally use. No payment or personal details are needed.'),
    phish('e-delivery', 'phish', flag('+92 300 555 0199', 'An unknown mobile number is not an official courier sender.'), 'SMS', `Parcel held! Pay ${flag('Rs 99 release fee', 'Unexpected tiny fees are common delivery-scam bait.')} at ${flag('http://fast-parcel.top/pay', 'This is not the courier’s official domain.')} in ${flag('30 minutes', 'The countdown is meant to rush you.')} or it will be destroyed.`),
    phish('e-social', 'phish', flag('help@instaqram-support.com', 'The q in instaqram is a lookalike trick.'), flag('Your photos will be deleted', 'A frightening threat pushes quick action.'), `Restore your account at ${flag('http://instaqram-login.com/verify', 'This lookalike site is not Instagram.')} and enter your ${flag('password and backup codes', 'Real support does not ask for backup codes by email.')}.`),
    phish('e-school', 'legit', 'Greenfield School <office@greenfield.edu>', 'Science club on Thursday', 'Hi Sam, science club meets in Room 4 at 3:30 PM on Thursday. Bring your notebook. Please ask your teacher if you have any questions.'),
    phish('e-game', 'phish', flag('admin@free-vbucks-generator.top', 'Free currency generators are classic scams.'), flag('Free game coins — limited!', 'Free currency plus urgency is bait.'), `Get 50,000 coins! ${flag('Download PlayerUnlock.apk', 'An unexpected app file may contain malware.')} and sign in with your ${flag('game password', 'Never enter your password into an unknown tool.')}.`),
    phish('e-wallet', 'phish', flag('JazzCash Security <verify@jazzcash-help.top>', 'The real company would not use this help subdomain.'), flag('Wallet suspended', 'Suspension threats are pressure tactics.'), `Send your ${flag('CNIC, MPIN and OTP', 'These secrets can give a scammer account access.')} to reactivate your wallet ${flag('immediately', 'Urgency is meant to stop you verifying.')}.`),
    phish('e-shop', 'legit', 'North Star Books <orders@northstarbooks.com>', 'Your order has shipped', 'Your order NS-2048 has shipped. Track it by opening the North Star Books app or visiting the account page you normally use. No further payment is required.'),
    phish('e-job', 'phish', flag('hr@easy-money-jobs.click', 'The domain and effortless-money offer are suspicious.'), flag('Earn $500 a day from home!', 'Unrealistic earnings are bait.'), `No experience needed. Pay a ${flag('$25 registration fee', 'Real employers do not charge you to apply.')} and send your ${flag('bank login', 'A job application never needs your bank login.')}.`),
    phish('e-cloud', 'phish', flag('no-reply@cloud-storage-free.xyz', 'This free-storage lookalike is not a known provider.'), flag('Storage full — files gone tonight', 'The threat creates unnecessary panic.'), `${flag('Click now', 'Pressure wording is suspicious.')} at ${flag('http://cloud-recovery-login.xyz', 'The link leads to a credential-harvesting lookalike.')} and enter your email password.`),
    phish('e-club', 'legit', 'City Football Club <coach@cityfootball.org>', 'Saturday practice moved indoors', 'Hello players, Saturday practice will be in the sports hall at 10 AM because of rain. Bring water and indoor shoes. Contact Coach Riley through the club office with questions.')
  ];

  banks.phish.medium = [
    phish('m-payroll', 'phish', 'People Team <payroll@company-benefits-support.com>', 'Updated salary statement', 'Hi Morgan, your revised salary statement is ready. Review the attached Payroll_2026.pdf.exe and sign in through the employee verification link to confirm your bank details.'),
    phish('m-invoice', 'phish', 'Apex Supplies <billing@apex-supplies.co>', 'Overdue invoice AP-8841', 'Please settle invoice AP-8841 today using the revised bank account below. Our previous account is on audit hold. Reply with the transfer receipt to avoid a late fee.'),
    phish('m-it', 'phish', 'IT Service Desk <helpdesk@company-mail-validation.net>', 'Mailbox migration required', 'Your mailbox is being migrated. Keep your current messages by validating your email password on our migration portal before 5 PM.'),
    phish('m-hotel', 'legit', 'Harbour Hotel <reservations@harbourhotel.com>', 'Reservation H-4928 confirmed', 'Dear Jordan, your stay from 18–20 June is confirmed. Check-in begins at 2 PM. Manage your booking through the Harbour Hotel website or call the number on your confirmation.'),
    phish('m-doc', 'phish', 'Maya Chen <maya.chen@partner-docs-share.com>', 'Shared: Q3 vendor proposal', 'Maya shared Q3_vendor_proposal.html with you. Open the document and authenticate with your work email password to continue. Access expires tonight.'),
    phish('m-refund', 'phish', 'Customer Care <refunds@online-store-resolution.com>', 'Refund pending for order 7712', 'We approved your refund. Confirm your card number, expiry and CVV so our team can return the payment to your account.'),
    phish('m-university', 'legit', 'Faculty Office <faculty@northbridge.edu>', 'Updated seminar location', 'Dear students, Tuesday’s seminar has moved to the main lecture theatre. The time is unchanged. Check the student portal for the updated room map.'),
    phish('m-ceo', 'phish', 'Daniel Ross, CEO <daniel.ross@exec-office-urgent.com>', 'Quick confidential favour', 'Are you at your desk? I am entering a meeting and need you to buy six gift cards for a client event. Keep this confidential and send photos of the codes.'),
    phish('m-domain', 'phish', 'Domain Registry <renewal@your-domain-registry.net>', 'Final renewal notice', 'Your company domain will be released tomorrow. Renew through our payment partner and submit the account password to prevent service interruption.'),
    phish('m-security', 'legit', 'Northbridge Accounts <security@northbridge.edu>', 'New sign-in to your account', 'A new sign-in was recorded on 16 December from Chrome on Windows. If this was you, no action is needed. If not, open the Northbridge app directly and use its security settings.'),
    phish('m-vendor', 'phish', 'Rina Patel <rina.patel@global-logl-stics.com>', 'Updated delivery account', 'Please use our new payment account for all future shipments. The change is effective immediately. Do not contact our old finance number as it is temporarily disconnected.'),
    phish('m-training', 'phish', 'Learning Team <training@staff-compliance-portal.org>', 'Mandatory compliance course', 'Complete your mandatory course by downloading Training_Player.scr. Your employee account will be restricted if the course is not completed today.')
  ];

  banks.phish.hard = [
    phish('m-hard-redirect', 'phish', 'Accounts <accounts@northbridge.edu>', 'Your annual account summary', 'Your annual summary is ready. Continue at https://northbridge.edu.accounts-review.net/summary and sign in to download your statement.'),
    phish('h-share', 'phish', 'Quinn Avery <quinn.avery@northbridge.edu>', 'Re: shared folder access', 'Thanks for the update. I moved the folder to our backup workspace. Use your email credentials at https://northbridge-docs.com/session to open it.'),
    phish('h-mfa', 'phish', 'Northbridge Identity <identity@northbridge.edu>', 'MFA enrolment review', 'Our records show a pending MFA change. If this was not you, cancel the request and read us the verification code sent to your phone so we can secure the account.'),
    phish('h-receipt', 'legit', 'Northbridge Print Services <print@northbridge.edu>', 'Receipt for print credit', 'Your £4.50 print-credit payment was successful. Receipt NP-18402 is available in your Northbridge account. No further action is required.'),
    phish('h-calendar', 'phish', 'Calendar Notifications <calendar@northbridge.edu.invite-center.com>', 'Updated: budget review', 'Priya updated the budget review. Join through https://northbridge.edu.invite-center.com/join and enter your mailbox password if prompted.'),
    phish('h-helpdesk', 'phish', 'Service Desk <servicedesk@northbridge.edu>', 'Ticket #48219 closed', 'Your mailbox quota ticket is resolved. To prevent recurrence, install the attached Quota_Manager.apk and approve all requested permissions.'),
    phish('h-statement', 'legit', 'Northbridge Finance <finance@northbridge.edu>', 'February statement available', 'Your February statement is available in the finance portal. Sign in through your usual Northbridge bookmark. Contact Finance using the directory number if anything looks unfamiliar.'),
    phish('h-auth', 'phish', 'Northbridge Sign-in <alerts@northbridge.edu>', 'Was this your sign-in?', 'A sign-in from Lahore was blocked. Review it at https://northbridge.edu@account-check.info/session. Enter your current password to confirm ownership.'),
    phish('h-contract', 'phish', 'Legal Review <legal@northbridge.edu>', 'Re: revised contractor terms', 'The revised terms are attached as Contract_Final.pdf.scr. Please review before noon and confirm your network credentials to unlock the document.'),
    phish('h-voicemail', 'phish', 'Voice Message <voicemail@northbridge.edu>', 'New message from extension 204', 'A 42-second voice message is waiting. Listen at http://northbridge-voice.download/message.html and allow the browser to install the required audio codec.'),
    phish('h-policy', 'legit', 'Northbridge HR <hr@northbridge.edu>', 'Holiday policy updated', 'The updated holiday policy is now in the staff handbook. No response is needed. Contact your HR representative through the staff directory with questions.'),
    phish('h-recovery', 'phish', 'Account Recovery <recovery@northbridge.edu>', 'Recovery phone changed', 'Your recovery phone was changed moments ago. Undo this at https://northbridge.account-recovery.center/undo and provide the next two MFA codes to verify it is really you.')
  ];

  const site = (id, title, primary, secondary, explanation) => ({ id, title, primary, secondary, explanation });
  banks.sites.easy = [
    site('se-paypal', 'PayPal', 'https://www.paypal.com/signin', 'http://www.paypa1-secure.top/signin', 'The fake site uses HTTP, a number instead of a letter, and a suspicious domain ending.'),
    site('se-google', 'Google', 'https://accounts.google.com/', 'http://accounts.g00gle-login.xyz/', 'Zeros replace letters and google-login.xyz is not Google’s domain.'),
    site('se-netflix', 'Netflix', 'https://www.netflix.com/login', 'http://netflix-free-account.top/login', 'Free-account bait and an insecure lookalike domain reveal the fake.'),
    site('se-amazon', 'Amazon', 'https://www.amazon.com/ap/signin', 'http://amazon-login.verify-account.click/', 'The real destination is verify-account.click, not Amazon.'),
    site('se-apple', 'Apple Account', 'https://account.apple.com/', 'http://apple-id-unlock.xyz/', 'The fake adds an unrelated domain and lacks HTTPS.'),
    site('se-steam', 'Steam', 'https://store.steampowered.com/login/', 'http://steam-community-free.top/login', 'The free-items subdomain is not steampowered.com.')
  ];
  banks.sites.medium = [
    site('sm-bank', 'North Bank', 'https://online.northbank.com/login', 'https://northbank.secure-login.net/session', 'The genuine-looking HTTPS padlock does not make secure-login.net part of North Bank.'),
    site('sm-mail', 'Northbridge Mail', 'https://mail.northbridge.edu/', 'https://northbridge.edu.mail-validation.net/', 'The registered domain is mail-validation.net; the opening text is only a subdomain.'),
    site('sm-shop', 'North Star Books', 'https://www.northstarbooks.com/account', 'https://northstarbooks-account.com/login', 'The added hyphen creates a different registered domain.'),
    site('sm-work', 'Employee Portal', 'https://portal.northbridge.edu/', 'https://northbridge-portal.net/login', 'northbridge-portal.net is not the organisation’s northbridge.edu domain.'),
    site('sm-cloud', 'CloudDrive', 'https://clouddrive.com/login', 'https://clouddrive.com.account-sync.net/', 'Everything before account-sync.net is just a misleading subdomain.'),
    site('sm-ticket', 'City Tickets', 'https://citytickets.org/signin', 'https://citytickets-support.com/signin', 'A support-themed lookalike domain is still a different company.')
  ];
  banks.sites.hard = [
    site('sh-identity', 'Northbridge Identity', 'https://identity.northbridge.edu/login', 'https://identity.northbridge.edu.account-check.info/login', 'The true host ends in account-check.info; HTTPS cannot make it official.'),
    site('sh-unicode', 'Global Wallet', 'https://globalwallet.com/signin', 'https://xn--globalwalet-2p4e.com/signin', 'The punycode domain may display lookalike characters.'),
    site('sh-at', 'Account Centre', 'https://account.northbridge.edu/', 'https://northbridge.edu@account-centre.info/', 'The browser ignores northbridge.edu before the @ sign; the destination is account-centre.info.'),
    site('sh-dash', 'Team Workspace', 'https://workspace.northbridge.edu/', 'https://workspace.northbridge-e.edu/', 'A single added hyphen changes the real domain.'),
    site('sh-port', 'Document Hub', 'https://docs.northbridge.edu/', 'https://docs.northbridge.edu.:443@doc-view.net/', 'The @ sign hides doc-view.net as the actual host.'),
    site('sh-sub', 'Learning Portal', 'https://learn.northbridge.edu/', 'https://learn.northbridge.edu.login.session-verify.net/', 'Only the final two labels, session-verify.net, identify the registered domain.')
  ];

  const file = (id, title, primary, secondary, unsafe, explanation) => ({ id, title, primary, secondary, unsafe, explanation });
  const easyFiles = [
    ['fe-invoice','Invoice.pdf.exe','Email attachment from an unknown sender','Asks to run as administrator',1,'The final .exe extension means this is a program, not a PDF.'],
    ['fe-notes','Revision_Notes.pdf','Teacher’s official class portal','Opens in your PDF reader',0,'The expected file type and trusted school source fit.'],
    ['fe-crack','Premium_Games_Free.apk','Pop-up advert on a streaming site','Requests contacts, SMS and accessibility access',1,'A pirated app from an advert with excessive permissions is dangerous.'],
    ['fe-photo','Science_Fair.jpg','Your own camera upload','Opens in the gallery',0,'This is an ordinary image from a known source.'],
    ['fe-update','Flash_Player_Update.scr','Random download pop-up','Claims your player is outdated',1,'Unexpected .scr installers are a common malware delivery method.'],
    ['fe-slides','Volcano_Lesson.pptx','School learning platform','Shared by your science teacher',0,'The file and source match a normal classroom activity.'],
    ['fe-booster','Phone_Booster.apk','Unknown download page','Requests permission to read OTP messages',1,'A booster has no legitimate need to read login codes.'],
    ['fe-music','Choir_Practice.mp3','Music teacher’s official cloud folder','Plays in your music app',0,'The expected media file and trusted source are consistent.']
  ];
  const mediumFiles = [
    ['fm-macro','Vendor_Quote.xlsm','New supplier you did not contact','Demands Enable Content to display prices',1,'An unexpected macro workbook can run malicious commands.'],
    ['fm-agenda','Board_Agenda.docx','Known colleague’s company address','Matches a meeting already on your calendar',0,'The sender, context and file type all match.'],
    ['fm-codec','Meeting_Codec.msi','Link in a chat from a new contact','Requests administrator installation',1,'Real meetings rarely need an unknown installer from a stranger.'],
    ['fm-report','Field_Report_2026.pdf','Internal document library','Digitally signed by your organisation',0,'A known library and organisation signature support trust.'],
    ['fm-font','Brand_Fonts.zip','Unsolicited marketing email','Contains Font_Manager.exe',1,'An archive hiding an executable is not a normal font delivery.'],
    ['fm-export','Expenses_March.csv','Your accounting app’s export function','Created after you chose Export',0,'You intentionally created this ordinary data file.'],
    ['fm-browser','Browser_Security_Patch.exe','Banner on a free download site','Not published by your browser vendor',1,'Browser updates should come through the browser, not a random banner.'],
    ['fm-map','Museum_Map.pdf','Museum’s official website','Linked from its Plan Your Visit page',0,'The official source and expected document make sense.']
  ];
  const hardFiles = [
    ['fh-double','Contract_Final.pdf','Compromised-looking supplier thread','Download name changes to Contract_Final.pdf.scr',1,'The downloaded executable extension conflicts with the PDF label.'],
    ['fh-signed','Teams_Addin.dll','Unknown mirror imitating a vendor','Valid-looking icon but no trusted publisher signature',1,'An icon proves nothing; the mirror and missing signature are warning signs.'],
    ['fh-update','Northbridge VPN update','Official VPN application prompt','Signed by Northbridge and delivered by managed devices',0,'The managed update channel and publisher match.'],
    ['fh-archive','Research_Data.zip','Expected research partner','Contains only the agreed .csv dataset',0,'The expected sender and contents match the planned transfer.'],
    ['fh-help','User_Guide.chm','Unexpected email attachment','Launches a script when a help topic opens',1,'Compiled help files can execute active content and should not arrive unexpectedly.'],
    ['fh-pdf','Conference_Poster.pdf','Conference organiser’s verified portal','Security warning appears only in a third-party online converter',0,'The original official file is expected; avoid uploading it to unknown converters.'],
    ['fh-package','Print_Driver.pkg','Pop-up claiming a driver is missing','Publisher cannot be verified by the operating system',1,'Use the managed device settings, not an unsigned pop-up driver.'],
    ['fh-image','Badge_Photo.png','Official badge upload you requested','Downloads as Badge_Photo.png.js',1,'The final .js extension makes it a script despite the image name.']
  ];
  for (const [level, entries] of [['easy',easyFiles],['medium',mediumFiles],['hard',hardFiles]]) banks.mal[level] = entries.map(([id,title,primary,secondary,unsafe,explanation]) => file(id,title,primary,secondary,unsafe,explanation));

  const conversation = (id, title, messages, safe, risky, unsure, explanation) => ({ id, title, messages, options: [
    { text: safe, points: 10, explanation }, { text: risky, points: 0, explanation: 'This gives the stranger what they want. Stop and verify independently.' }, { text: unsure, points: 5, explanation: 'Asking is a start, but verify through a trusted channel before continuing.' }
  ]});
  const chatData = {
    easy: [
      ['ce-otp','Bank Security','Hi, this is your bank. Send the 6-digit code we just texted to keep your account open.','I will not share codes. I’ll call the bank using its official number.','Here is the code: 482910','Why do you need it?','Banks never need your one-time code in chat.'],
      ['ce-gift','Mike · Tech Support','Your computer is infected. Buy two gift cards and send me the codes for repairs.','I’ll end the chat and contact official support.','Okay, I’ll buy them now','Can I pay tomorrow?','Gift-card demands are a clear scam sign.'],
      ['ce-prize','Prize Team','You won a phone! Pay the delivery fee here and send your card PIN.','I’ll ignore and report this prize message.','I’ll send the fee and PIN','Is the phone really free?','A real prize never needs your PIN.'],
      ['ce-remote','Windows Help','Install RemoteControl.apk so I can repair your laptop.','No. I’ll close the chat and use trusted support.','I’m installing it now','What will the app do?','Unexpected remote-access apps let scammers control your device.'],
      ['ce-family','New Number','Hi Mum, I lost my phone. Send Rs 5000 to this account urgently.','I’ll call your usual number to check first.','Sending the money now','Which account is this?','Verify a new-number money request using a known contact.']
    ],
    medium: [
      ['cm-boss','Daniel · Managing Director','I’m in a meeting. Send photos of six gift-card codes for a client. Keep it quiet.','I’ll verify using your known work number and won’t buy cards.','I’ll send the codes now','Can you email me instead?','Secrecy plus gift cards is executive impersonation.'],
      ['cm-it','IT Helpdesk','We are migrating accounts. Reply with your current password to preserve your mailbox.','I’ll use the official IT portal and won’t send my password.','My password is BlueSky42','Can you confirm your employee ID?','Real IT staff do not need your password.'],
      ['cm-delivery','Parcel Support','Your address is incomplete. Confirm it with your card details through this link.','I’ll open the courier’s official app and check there.','I’ll use your link','Can I give just the card number?','Use an official app rather than an unexpected payment link.'],
      ['cm-colleague','Sara · Finance','Our supplier changed banks. Pay the invoice to this new account today.','I’ll call the supplier using the number already on file.','I’ll make the transfer','Can you send a new invoice?','Verify bank-detail changes independently.'],
      ['cm-admin','Page Admin','Your business page violated policy. Appeal here with your login and backup code.','I’ll check the platform’s own support centre.','I’ll submit both codes','What policy was violated?','Backup codes are as sensitive as passwords.']
    ],
    hard: [
      ['ch-callback','Northbridge Service Desk','This is Priya from IT, ticket 48219. I sent an MFA prompt; approve it so I can close your ticket.','I won’t approve it. I’ll call the service desk from the staff directory.','Approved — please close the ticket','Can you confirm the ticket details?','An unsolicited MFA prompt can be an attacker’s login attempt.'],
      ['ch-vendor','Rina · Supplier Accounts','Following our call, use the attached updated bank letter. No need to re-verify because I’m on annual leave tomorrow.','I’ll verify through the supplier’s established contact before changing anything.','Understood, I’ll update the account','Can you send it from your other email too?','A familiar thread can be compromised; payment changes still need verification.'],
      ['ch-meeting','Calendar Assistant','Your organiser enabled external joining. Sign in with your email password to view the agenda.','I’ll open my normal calendar instead and ask the organiser directly.','I’ll sign in on the page','Can you resend the invite?','Use the normal calendar app rather than credentials in a chat link.'],
      ['ch-security','Identity Protection','We blocked a login. Read me the next two MFA codes to reverse the recovery-phone change.','I’ll refuse and change my password through the official app.','The codes are 114820 and 990211','Can you tell me which phone was added?','Never disclose MFA codes, even during a supposed reversal.'],
      ['ch-sharedoc','Quinn · Project Team','The document moved to backup storage. Your existing session will work if you re-enter your mailbox password.','I’ll use the usual shared workspace and confirm with Quinn.','I’ll re-enter my password','Can you share the file name?','A plausible document request can still lead to credential theft.']
    ]
  };
  for (const [level, entries] of Object.entries(chatData)) banks.chat[level] = entries.map(([id,title,text,safe,risky,unsure,explanation]) => conversation(id,title,[text],safe,risky,unsure,explanation));

  function random(seed) {
    let value = seed >>> 0;
    return () => { value += 0x6D2B79F5; let t = value; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function take(module, difficulty, count) {
    const bank = banks[module]?.[difficulty];
    if (!bank) throw new Error('Unknown practice difficulty.');
    const key = `${module}:${difficulty}`;
    const run = runs[key] = (runs[key] || 0) + 1;
    const next = bank.map(item => ({ ...item }));
    const rng = random(run * 7919 + module.length * 101 + difficulty.length * 37);
    for (let i = next.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [next[i], next[j]] = [next[j], next[i]]; }
    if (module === 'chat') for (const item of next) {
      item.options = item.options.map(option => ({ ...option }));
      for (let i = item.options.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [item.options[i], item.options[j]] = [item.options[j], item.options[i]]; }
    }
    return next.slice(0, Math.min(count, next.length));
  }

  window.MissionGenerator = { banks, take };
})();
