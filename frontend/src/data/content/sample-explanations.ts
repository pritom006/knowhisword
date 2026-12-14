import "server-only";

/**
 * SAMPLE CONTENT FOR DESIGN REVIEW.
 *
 * These entries stand in for rows from the master content workbook until it is
 * imported. They are written for preview only and must be replaced by the
 * reviewed workbook content before launch. Verses without a published entry
 * show the "explanations are being prepared" message: nothing is generated.
 */
export type ContentStatus = "published" | "in_review" | "draft";

export type ExplanationRecord = {
  book: string;
  chapter: number;
  verse: number;
  status: ContentStatus;
  sample: boolean;
  simple: string | null;
  child: string | null;
  context: string | null;
  application: string | null;
};

export const sampleExplanations: ExplanationRecord[] = [
  {
    book: "genesis",
    chapter: 1,
    verse: 1,
    status: "published",
    sample: true,
    simple:
      "Before anything else existed, God was already there, and he made everything: the sky above, the earth below and all that is in them. The Bible opens by saying the world is not an accident. It has a maker.",
    child:
      "A long, long time ago, before there were any stars, trees or people, God was there. God made the sky and the whole world. Everything you can see started because God made it.",
    context:
      "Genesis is the first book of the Bible and of the Torah, the five books traditionally linked with Moses. Its opening chapter was heard by people surrounded by nations who worshipped the sun, moon and sea as gods. Genesis 1 presents these as things God made, not gods to be feared.",
    application:
      "If God made everything, then nothing you see today is meaningless, including you. When the day feels random or out of control, this verse is a reminder that the world began with purpose and still belongs to its maker.",
  },
  {
    book: "genesis",
    chapter: 1,
    verse: 3,
    status: "published",
    sample: true,
    simple:
      "God speaks, and light appears. This is the first thing God makes in the creation story, and he makes it by simply saying the word. It shows that God's word has the power to bring things into being.",
    child:
      "At first everything was dark. Then God said, “Let there be light,” and light came, just like that! God only had to speak, and it happened.",
    context:
      "Verse 2 describes the earth as formless, empty and dark. The first act of creation answers that darkness with light, before the sun appears in verse 14, so the light comes from God rather than from the sky. Later writers return to this moment: Paul says the God who said light should shine out of darkness has shone in our hearts (2 Corinthians 4:6).",
    application:
      "Darkness is not the final word. When a situation feels formless or hopeless, this verse shows a God who speaks into darkness and changes it. It can be a simple prayer for a hard morning: let there be light here.",
  },
  {
    book: "psalms",
    chapter: 23,
    verse: 1,
    status: "published",
    sample: true,
    simple:
      "David compares God to a shepherd and himself to a sheep. Because God looks after him the way a good shepherd looks after his flock, he trusts that he will have everything he truly needs.",
    child:
      "A shepherd takes care of sheep. He finds them grass to eat and water to drink, and keeps them safe. This verse says God takes care of us like that, so we don't need to worry.",
    context:
      "David was a shepherd before he became king of Israel, so he knew the work closely. “Yahweh” is God's personal name in Hebrew; many English Bibles write it as “the LORD”. Kings in the ancient Near East were often called shepherds of their people, so calling God a shepherd also names him as the true king.",
    application:
      "When you feel you don't have enough, whether time, money or strength, this verse invites you to name what you actually need today and trust God with it, one day at a time.",
  },
  {
    book: "proverbs",
    chapter: 3,
    verse: 5,
    status: "published",
    sample: true,
    simple:
      "Put your full trust in God instead of relying only on what you can work out yourself. Our own view is limited; God sees everything.",
    child:
      "Sometimes we think we know best, but we can't see everything. This verse says to trust God with our whole heart, because he knows more than we do.",
    context:
      "Proverbs is a collection of wise sayings, many linked with King Solomon. Chapters 1–9 are written like a parent teaching a child. “Heart” in Hebrew means the whole inner person, including thinking and choosing, not just feelings.",
    application:
      "Before a big decision, ask for wisdom first rather than last. Weigh your options carefully, and hold your own reasoning a little more loosely than you normally would.",
  },
  {
    book: "isaiah",
    chapter: 40,
    verse: 31,
    status: "published",
    sample: true,
    simple:
      "People who wait on God and depend on him will be given fresh strength. They will keep going when they would otherwise give up.",
    child:
      "Even grown-ups get tired. This verse says that when we trust God, he gives us new strength, like an eagle flying high without getting tired.",
    context:
      "Isaiah 40 begins a new section of the book, written to comfort God's people in exile in Babylon. They felt forgotten. The chapter reminds them that the God who made the stars does not grow tired, and he shares that strength with those who wait for him.",
    application:
      "Waiting isn't wasted time. On a draining day, take a moment to stop and pray before pushing on. Rest and trust are part of how strength is renewed.",
  },
  {
    book: "john",
    chapter: 3,
    verse: 16,
    status: "published",
    sample: true,
    simple:
      "God loves the whole world so much that he gave his Son, Jesus. Anyone who trusts in Jesus will not be lost but will have life with God that never ends.",
    child:
      "God loves everyone in the whole world. He loves us so much that he sent his Son, Jesus, so that everyone who believes in him can live with God forever.",
    context:
      "Jesus speaks these words, or John reflects on them, in a night conversation with Nicodemus, a Jewish teacher and member of the ruling council. “Only born Son” translates a Greek word meaning one of a kind. It is often called the heart of the Gospel in a single sentence.",
    application:
      "This verse starts with God's love, not our effort. If you feel you have to earn your worth, read it slowly and notice who does the loving and the giving.",
  },
  {
    book: "romans",
    chapter: 8,
    verse: 28,
    status: "published",
    sample: true,
    simple:
      "Paul says that God is at work in everything that happens to those who love him, bringing good out of it. It doesn't say everything is good, but that God can use everything for good.",
    child:
      "Even when something sad or hard happens, God can still do something good with it. He never stops caring for the people who love him.",
    context:
      "Paul wrote Romans to Christians in Rome, around AD 57, before he had visited them. Chapter 8 talks about suffering and hope, and this verse sits between the Spirit praying for believers (verses 26–27) and the promise that nothing can separate them from God's love (verses 38–39).",
    application:
      "Rather than pretending a hard situation is fine, you can be honest about the pain and still look for what God might be doing in it. Writing those moments down can help you see them later.",
  },
  {
    book: "philippians",
    chapter: 4,
    verse: 13,
    status: "published",
    sample: true,
    simple:
      "Paul says that, with Christ giving him strength, he can face any situation, whether he has plenty or very little.",
    child:
      "Paul knew that Jesus helped him be strong, whether things were going well or badly. Jesus can help us be strong too.",
    context:
      "Paul wrote this letter from prison. In the verses before, he says he has learned to be content whether full or hungry. So “all things” means enduring every circumstance, not achieving any goal we choose.",
    application:
      "Contentment can be learned. In a season of having less, or more, ask Christ for the strength to be faithful exactly where you are.",
  },
  {
    // In review: shows the "being prepared" message, never draft text.
    book: "john",
    chapter: 1,
    verse: 1,
    status: "in_review",
    sample: true,
    simple: "Draft awaiting review.",
    child: null,
    context: null,
    application: null,
  },
];
