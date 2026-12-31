const {parse}=require('../www/logic.js');const a=require('assert');
let r=parse('मोनू कटकानी जी\n11/12/26\nसुबह बोतल 30\nमोहन टॉकीज','2026-12-29');
a.deepStrictEqual(r.map(o=>[o.party,o.location,o.date,o.slot,o.qty,o.item]),[['मोनू कटकानी जी','मोहन टॉकीज','2026-12-11','m',30,'camper']]);
r=parse('18/7/26\nअमृत गार्डन\nपंकज जी चाणोदीया\nशाम 35\n19/7/26\nसुबह 40\nशाम 60','2026-12-29');
a.deepStrictEqual(r.map(o=>[o.party,o.location,o.date,o.slot,o.qty]),[['पंकज जी चाणोदीया','अमृत गार्डन','2026-07-18','e',35],['पंकज जी चाणोदीया','अमृत गार्डन','2026-07-19','m',40],['पंकज जी चाणोदीया','अमृत गार्डन','2026-07-19','e',60]]);
r=parse('राम जी\n98765 43210\n20/12/26\nदोपहर 2:00 5 पेटी\nहॉल','2026-12-29');
a.deepStrictEqual([r[0].phone,r[0].time,r[0].item,r[0].qty,r[0].location,r[0].slot],['9876543210','2:00','peti',5,'हॉल','a']);
r=parse('श्याम जी\n11/12/26\nशाम 20','2026-12-29');a.strictEqual(r[0].location,'');
console.log('logic ok');
