
const templates = {
  "New Launch": {
    "Friendly": {
      subjects: [
        "Meet {product} – Your new fave awaits!",
        "{product} is finally here 🎉",
        "Say hello to {product}!",
        "Get ready for {product} 🚀",
        "The wait is over – {product} is here!",
        "{product} is calling your name 💌",
        "Step into the future with {product}",
        "It’s official: {product} has arrived",
        "Your new journey starts with {product}",
        "Fresh drop: {product} just landed!"
      ],
      bodies: [
        "We’re excited to introduce {product}! Designed with care, it’s ready to become your favorite. Don’t wait too long—grab yours today.",
        "{product} has officially launched! Fresh, exciting, and made for you. Be among the first to try it and start your journey today.",
        "Say hello to {product}, built with love and designed to impress. Kick off this launch with us and enjoy something truly special."
      ],
      image: "Lifestyle photo of {product} in use"
    },
    "Luxe": {
      subjects: [
        "Discover elegance with {product}",
        "{product}: Crafted for sophistication",
        "Unveiling {product} – luxury defined",
        "Redefine style with {product}",
        "Experience pure refinement: {product}",
        "Step into elegance: {product}",
        "Exclusive launch: {product}",
        "{product} – made for connoisseurs",
        "Your luxury moment: {product}",
        "A new era of style: {product}"
      ],
      bodies: [
        "Experience the art of luxury with {product}. Meticulously designed, it redefines elegance and style.",
        "{product} isn’t just a launch—it’s a statement. Elevate your life with this refined creation today.",
        "Redefine sophistication with {product}, the epitome of modern luxury."
      ],
      image: "Minimalist luxury product photo"
    },
    "GenZ": {
      subjects: [
        "{product} just dropped. You in or nah?",
        "Big vibes only: {product} 🔥",
        "Low-key obsessed with {product} 👀",
        "{product} = main character energy",
        "The drip is here: {product}",
        "Bestie, {product} is live ✨",
        "POV: You just copped {product}",
        "Hyped rn: {product}",
        "{product} is the new vibe 💯",
        "Catch flights & {product}"
      ],
      bodies: [
        "Yo, {product} just dropped! It’s giving main character energy. Don’t let the FOMO hit—snag it now.",
        "Bestie, {product} is live and it’s straight 🔥. Get it before the hype sells out.",
        "Real talk: {product} is trending everywhere. Don’t be left behind."
      ],
      image: "Trendy lifestyle shot of {product}"
    },
    "Corporate": {
      subjects: [
        "Introducing {product} – Built for results",
        "{product}: Launching today",
        "Upgrade your workflow with {product}",
        "New professional standard: {product}",
        "Drive efficiency with {product}",
        "{product}: Your smart solution",
        "Innovation meets reliability: {product}",
        "Now live: {product}",
        "Empowering success with {product}",
        "Start strong with {product}"
      ],
      bodies: [
        "{product} has arrived! Designed to meet professional needs, it’s reliable and effective.",
        "Unlock productivity with {product}. Built for performance, designed for success.",
        "Introducing {product}, your new partner in efficiency."
      ],
      image: "Clean product demo shot"
    }
  },

  "Sale": {
    "Friendly": {
      subjects: [
        "Hurry! {product} is on sale 🎉",
        "Don’t miss {product} discounts",
        "Save big on {product} today!",
        "{product} at prices you’ll love",
        "Steals & deals on {product}",
        "Flash Sale: {product} ⏰",
        "Shop smarter with {product} discounts",
        "{product} just got cheaper 💸",
        "Happy shopping with {product}",
        "It’s deal time: {product}"
      ],
      bodies: [
        "We’ve got exciting news! {product} is now available at an exclusive discount.",
        "{product} is on sale for a limited time. Your favorites at better prices—don’t miss it.",
        "Smile big: {product} is now yours at a friendlier price."
      ],
      image: "Cheerful banner-style image with {product}"
    },
    "Luxe": {
      subjects: [
        "Indulge in {product} at 20% off",
        "Elegance, now on sale – {product}",
        "Luxury for less: {product}",
        "Your moment of luxury: {product}",
        "Timeless elegance, discounted {product}",
        "{product}: Rare sale offer",
        "Grace meets savings: {product}",
        "Experience luxury smarter: {product}",
        "A deal in style: {product}",
        "Exclusive savings on {product}"
      ],
      bodies: [
        "Your moment of indulgence is here. Enjoy {product} at 20% off and add timeless elegance.",
        "{product} rarely goes on sale. Elevate your lifestyle with this limited-time luxury.",
        "Save with sophistication: {product} is elegance made accessible."
      ],
      image: "Minimalist elegant {product} photo"
    },
    "GenZ": {
      subjects: [
        "{product} sale is giving 🔥",
        "Run, don’t walk – {product} is discounted",
        "Bestie, {product} is on sale 👀",
        "It’s the {product} discount for me",
        "Copped {product}? Get it cheaper now",
        "FOMO sale: {product}",
        "Hyped & discounted: {product}",
        "{product} deals rn = unreal",
        "Snag {product} while it’s cheap",
        "Your vibe upgrade: {product} sale"
      ],
      bodies: [
        "Okay, we’re screaming—{product} is on sale and it’s everything.",
        "{product} is discounted rn and you NEED to grab it before it’s gone.",
        "Low prices, high vibes: {product} is yours to cop now."
      ],
      image: "Colorful sale-themed image with {product}"
    },
    "Corporate": {
      subjects: [
        "Special offer: {product} at reduced price",
        "Upgrade smart with {product}",
        "Limited-time savings on {product}",
        "Invest better with {product}",
        "Unlock value: {product} discount",
        "{product}: Professional savings",
        "Save big, deliver more: {product}",
        "Discounted efficiency: {product}",
        "{product} – smarter spend",
        "Act now: {product} reduced"
      ],
      bodies: [
        "Take advantage of this limited-time sale on {product}.",
        "Maximize ROI with {product}, now at a reduced price.",
        "Smarter spending starts here: save on {product} today."
      ],
      image: "Business-style sale graphic with {product}"
    }
  },

  "UGC": {
    "Friendly": {
      subjects: [
        "See how friends are loving {product} 💕",
        "Your crew can’t stop talking about {product}",
        "{product} fan stories you’ll love",
        "Why everyone’s obsessed with {product}",
        "Honest reviews on {product} 👌",
        "Real smiles, real {product}",
        "Friend-approved: {product}",
        "Community favorites: {product}",
        "Customers say YES to {product}",
        "Life feels better with {product}"
      ],
      bodies: [
        "Our community is buzzing about {product}. From fun experiences to daily wins, people everywhere are loving it.",
        "Friends, families, and fans agree: {product} is the real deal. Don’t just watch—be part of it now.",
        "See what the buzz is about! People like you are sharing amazing {product} stories."
      ],
      image: "Photo collage of real people enjoying {product}"
    },
    "Luxe": {
      subjects: [
        "Admired by many, loved for {product}",
        "Real voices, timeless elegance: {product}",
        "Luxury spoken through {product}",
        "Praise that defines {product}",
        "Testimonials of pure class: {product}",
        "Discerning users adore {product}",
        "Stories of elegance with {product}",
        "Your peers recommend {product}",
        "The sophisticated choice: {product}",
        "Admiration meets {product}"
      ],
      bodies: [
        "Trusted voices describe {product} as elegance redefined.",
        "{product} has captured hearts with its timeless charm.",
        "When people speak of refinement, {product} always makes the list."
      ],
      image: "Premium customer testimonial featuring {product}"
    },
    "GenZ": {
      subjects: [
        "POV: you just copped {product} 😎",
        "Everyone’s flexing {product} rn",
        "TikTok fam is vibing with {product} ✨",
        "Reviews going viral for {product}",
        "Your FYP = full of {product} 👀",
        "The internet can’t stop hyping {product}",
        "Unboxing {product} = pure vibes",
        "{product} glow-ups everywhere 💫",
        "Check the hype: {product} trend",
        "When besties review {product} ❤️"
      ],
      bodies: [
        "Real talk: {product} is flooding feeds with unboxings and hype vids.",
        "Besties everywhere are posting {product} and the vibes are 🔥.",
        "From TikTok to Insta reels, {product} is the new wave."
      ],
      image: "UGC-style selfie with {product}"
    },
    "Corporate": {
      subjects: [
        "Professionals recommend {product}",
        "Trusted by peers, proven by {product}",
        "Case studies highlight {product}",
        "Real feedback on {product}",
        "Industry leaders use {product}",
        "User-driven success: {product}",
        "What clients say about {product}",
        "Workplace wins with {product}",
        "Backed by results: {product}",
        "Professional voices trust {product}"
      ],
      bodies: [
        "Across industries, professionals trust {product} for results.",
        "Feedback confirms {product} is a smart choice for efficiency.",
        "Case studies show {product} consistently delivers impact."
      ],
      image: "Business testimonial photo featuring {product}"
    }
  },

  "Testimonial": {
    "Friendly": {
      subjects: [
        "Hear why users love {product} ❤️",
        "Customer stories about {product}",
        "Real people, real love for {product}",
        "What fans say about {product}",
        "{product} wins hearts daily",
        "Happy customers, happy {product}",
        "Community reviews: {product}",
        "Smiles powered by {product}",
        "The hype is real: {product}",
        "Your story starts with {product}"
      ],
      bodies: [
        "Our community can’t stop talking about {product}. Their words say it all.",
        "From first-time users to loyal fans, {product} is winning hearts.",
        "See why customers everywhere are choosing {product}."
      ],
      image: "Customer smiling with {product}"
    },
    "Luxe": {
      subjects: [
        "Testimonials that shine with {product}",
        "Elegance praised: {product}",
        "Luxury endorsed by users",
        "Grace in every story: {product}",
        "Trusted in style: {product}",
        "Reviews of refined {product}",
        "Testimonials of timelessness: {product}",
        "Discerning voices on {product}",
        "Elite choices: {product}",
        "Exquisite feedback on {product}"
      ],
      bodies: [
        "Esteemed voices describe {product} as elegance personified.",
        "Luxury lovers highlight the timelessness of {product}.",
        "Experience {product}, praised for grace and refinement."
      ],
      image: "Elegant portrait featuring {product}"
    },
    "GenZ": {
      subjects: [
        "Bestie reviews are in… {product} slaps",
        "{product} is trending in reviews 👀",
        "Low-key everyone loves {product}",
        "The streets rated {product} 🔥",
        "FYP full of {product} testimonials",
        "Check the vibe check: {product}",
        "Your squad approves {product}",
        "{product} = no cap amazing",
        "People say {product} >>>",
        "Best purchase ever? {product}"
      ],
      bodies: [
        "The reviews are in and {product} = 🔥.",
        "Everyone’s vibing with {product} and hyping it up.",
        "{product} has been called the ultimate glow-up product."
      ],
      image: "Casual TikTok-style review image"
    },
    "Corporate": {
      subjects: [
        "Client success with {product}",
        "What professionals say about {product}",
        "Case studies on {product}",
        "Performance reviews: {product}",
        "Proven results with {product}",
        "Business leaders trust {product}",
        "Efficiency praised in {product}",
        "ROI validated: {product}",
        "Client satisfaction from {product}",
        "Results-driven stories: {product}"
      ],
      bodies: [
        "Professionals highlight {product} for its efficiency and value.",
        "Case studies show {product} delivers measurable results.",
        "Clients consistently report success with {product}."
      ],
      image: "Client success story graphic"
    }
  },

  "Newsletter": {
    "Friendly": {
      subjects: [
        "Here’s your {product} update 🎉",
        "Fresh news: {product}",
        "Stay in the loop with {product}",
        "Weekly cheer with {product}",
        "{product} vibes incoming",
        "Happy mail: {product} edition",
        "Catch the latest: {product}",
        "The buzz around {product}",
        "{product} spotlight this week",
        "Brighten your day with {product}"
      ],
      bodies: [
        "Welcome to your {product} update! Packed with tips, stories, and exciting news.",
        "Stay tuned for fresh updates on {product}, straight to your inbox.",
        "This week’s highlights: {product}, community love, and more."
      ],
      image: "Cheerful newsletter banner"
    },
    "Luxe": {
      subjects: [
        "Your exclusive {product} newsletter",
        "Elegance delivered: {product} insights",
        "Luxury news featuring {product}",
        "Weekly refinement: {product}",
        "Premium scoop on {product}",
        "{product}: Edition of distinction",
        "Elite updates on {product}",
        "Curated insights: {product}",
        "Elegant details of {product}",
        "Refined reading: {product}"
      ],
      bodies: [
        "This exclusive newsletter brings you the finest updates on {product}.",
        "Stay ahead of trends and indulge in premium {product} insights.",
        "Discover luxury stories surrounding {product}, crafted for you."
      ],
      image: "Minimalist elegant newsletter graphic"
    },
    "GenZ": {
      subjects: [
        "Spill the tea ☕ on {product}",
        "Hot drops + news about {product} 👀",
        "Catch up quick: {product}",
        "Bestie update: {product} vibes",
        "Glow-up mail: {product}",
        "{product} buzz = unreal rn",
        "Trendy scoop: {product}",
        "Viral updates on {product}",
        "The plug for {product}",
        "{product} fam newsletter ✨"
      ],
      bodies: [
        "Hey bestie 👋 this newsletter is packed with hot {product} news.",
        "Catch the vibe: {product} updates you can’t miss.",
        "All the highlights you need about {product}, right here."
      ],
      image: "Trendy digital-style graphic"
    },
    "Corporate": {
      subjects: [
        "Updates on {product} – stay informed",
        "Your {product} industry newsletter",
        "Professional insights: {product}",
        "Weekly report: {product}",
        "Strategic updates: {product}",
        "{product} industry briefing",
        "Smart insights on {product}",
        "Business focus: {product}",
        "Your trusted {product} news",
        "Knowledge hub: {product}"
      ],
      bodies: [
        "Get the latest professional updates and insights on {product}.",
        "Stay informed, stay relevant: {product} newsletter is here.",
        "Learn key trends and updates around {product} today."
      ],
      image: "Clean corporate newsletter graphic"
    }
  }
};

// ------------------ SCRIPT LOGIC ------------------
let lastInputs = {};

function generateEmail(product, emailType, tone) {
  const template = templates[emailType][tone];

  const subjects = template.subjects
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(s => s.replace(/{product}/g, product));

  const body = template.bodies[
    Math.floor(Math.random() * template.bodies.length)
  ].replace(/{product}/g, product);

  const image = template.image.replace(/{product}/g, product);

  const subjectList = document.getElementById("subjectLines");
  subjectList.innerHTML = "";
  subjects.forEach((s, i) => {
    const li = document.createElement("li");
    li.classList.add("flex", "items-center", "justify-between");
    li.innerHTML = `<span>${s}</span>
      <button class="ml-2 px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 copyBtn">Copy</button>`;
    subjectList.appendChild(li);
  });

  document.getElementById("emailBody").textContent = body;
  document.getElementById("imageSuggestion").textContent = image;

  document.getElementById("copyBody").onclick = () => copyText(body);
  document.querySelectorAll(".copyBtn").forEach((btn, i) => {
    btn.onclick = () => copyText(subjects[i]);
  });

  const output = document.getElementById("output");
  output.classList.remove("hidden", "opacity-0");
  setTimeout(() => output.classList.add("opacity-100"), 50);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    playClick();
    alert("Copied!");
  });
}

function playClick() {
  document.getElementById("clickSound").play();
}

document.getElementById("emailForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const product = document.getElementById("product").value.trim();
  const emailType = document.getElementById("emailType").value;
  const tone = document.getElementById("tone").value;

  lastInputs = { product, emailType, tone };

  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("output").classList.add("hidden");

  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
    generateEmail(product, emailType, tone);
  }, 1200);
});

document.getElementById("regenerate").addEventListener("click", () => {
  const { product, emailType, tone } = lastInputs;
  playClick();
  generateEmail(product, emailType, tone);
});

// ------------------ SHARE BUTTONS ------------------
document.getElementById("shareTwitter").addEventListener("click", () => {
  playClick();
  const subject = document.querySelector("#subjectLines li span")?.textContent || "Check this out!";
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(subject)}`;
  window.open(url, "_blank");
});

document.getElementById("shareLinkedIn").addEventListener("click", () => {
  playClick();
  const body = document.getElementById("emailBody").textContent;
  const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(body)}`;
  window.open(url, "_blank");
});
