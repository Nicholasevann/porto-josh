export const projects: {name:string, type:string, category:string, description:string, color:string, images:number[], video?:number}[] = [
  {name:'Fancy Flakes', type:'Commercial', category:'Skincare Campaign', color:'#edcdd5', images:[9,8,11,10],
    description:'I designed social posts and e-commerce graphics for an Indonesian skincare brand, highlighting the ingredients and benefits of its Glowing Crystal Day Cream.'},
  {name:'Pay2Home', type:'Commercial',category:'Marketing Campaigns',color:'#99b7de',images:[16,13,17,12,14,15],
    description:'At Pay2Home Singapore, I work with the marketing team on campaigns for people sending money home. These pieces include a referral reward, a Hari Raya giveaway and a Myanmar transfer promotion.'},
  {name:'Wandr-e', type:'Commercial',category:'Digital Campaigns',color:'#90c8c2',images:[25,23,24,22,26,27],
    description:'I paired app screens with family portraits and destination imagery for Wandr-e’s first-transfer offers. The series includes campaigns for customers sending money to Indonesia and the Philippines.'},
  {name:'Aster Coffee', type:'Personal', category:'Social Media Design', color:'#c4ad96', images:[6,5,4,7],
    description:'A café concept built around coffee breaks. I designed a menu guide, a morning promotion and launch posts for two mint lattes.'},
  {name:'Prana Yoga', type:'Personal', category:'Social Media Design', color:'#a8ab9a', images:[19,18,20,21],
    description:'A social series for a yoga studio concept, from the opening class invitation to the pricing guide. Soft photography and a forest green palette tie the posts together.'},
  {name:'Product Ad Design',type:'Personal',category:'AI-assisted Advertising',color:'#c1b9b0',images:[0,1,3,2],
    description:'I paired AI-generated product images with custom layouts and headlines. The series moves from soft neutrals for a cushion compact to a dark coffee ad, a bright shampoo splash and a pink serum campaign.'},
  ...[
    {video:5, name:'Getting started with Pay2Home', category:'Pay2Home · Product explainer',
      description:'I combined live footage with app screens to introduce Pay2Home’s services. The walkthrough follows a new customer from phone verification to choosing a recipient and reviewing the transfer fee.'},
    {video:4, name:'Paying with NETS', category:'Pay2Home · App tutorial',
      description:'Animated taps guide viewers through linking a NETS bank card and paying for a transfer in the Pay2Home app. I paired each screen with a short instruction so viewers can follow along on their phones.'},
    {video:0, name:'Sending money abroad?', category:'Wandr-e · Motion ad',
      description:'A question opens this short ad for Wandr-e. The phone screen and world map bring the free transfer offer into view, alongside a QR code for sign-up.'},
    {video:1, name:'Why pay transfer fees?', category:'Wandr-e · Motion ad',
      description:'I built this variation around the cost of sending money. Animated coins and country flags lead into a large $0 and a prompt to download the app.'},
    {video:6, name:'Sending money home', category:'Pay2Home · Vertical social ad',
      description:'This vertical edit moves from a customer sending money on her phone to the options available in person. Quick cuts and on-screen captions connect the app, branches and self-service machines.'},
    {video:2, name:'Australian migration services', category:'ONEderland Consulting · Brand video',
      description:'An animated introduction to the agency’s visa services. I grouped the options into illustrated cards, then used client reviews and a consultation prompt to close the video.'},
    {video:3, name:'Facing depression during the pandemic', category:'Indonesian · Animated explainer',
      description:'I used a recurring character and numbered captions to tell a story about isolation during the pandemic. Everyday scenes illustrate the themes of finding meaningful activities and staying in touch.'},
    {video:7, name:'Healthy Community', category:'IMAKRIS UM × RGCC Malang · Event teaser',
      description:'An Indonesian-language teaser asks what makes a community healthy. Illustrated scenes of friends gathering and connecting online lead into the event title and the two organizers’ names.'}
  ].map(item=>({...item, type:'Motion', color:'#111', images:[] as number[]}))
];


export const artworkTitles = [
  'UV Bright Cushion · Makeup campaign', 'Bold Meets Velvet · Iced coffee',
  'Good Hair, Great Fun · Hair care', 'Small Drops, Good Stuff · Serum',
  'Coffee guide · Espresso to caramel latte', 'Salted Caramel Latte · Hot or iced?',
  'New on the menu · Hot and iced mint lattes', 'Morning special · 20% off',
  'Wajah cerah, Tanpa batas! · Day cream', 'Glowing Crystal Day Cream · Product spotlight',
  'Day cream · Formula highlights', 'Day cream · Product benefits',
  'Raya Scratch & Win · 2026', 'Sending money to Myanmar',
  'Pay2Home Hong Kong · Social channels', 'My Pay2Home Story · Customer campaign',
  'Bring a Buddy · Referral rewards', 'Miles Apart, Together at Heart · Family transfers',
  'Class pricing · Private and group packages', 'Mind and body · Studio introduction',
  'Free opening class · Booking invitation', 'First month · 20% off',
  'First transfer · Fee promotion', 'Unbox your first transfer · App download',
  'Sending money to Indonesia', 'Send love beyond borders · Family campaign',
  'Closing the distance · Family transfers', 'July calendar · Transfer fee promotion'
];
