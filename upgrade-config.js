window.MENU_UPGRADE_CONFIG={
  client:"zain-market",
  name:"زين ماركت",
  instapay:"01013132353",
  vodafone:"",
  hideVodafone:false,
  freeDeliveryThreshold:0,
  announcement:"أهلاً بكم في زين ماركت — اطلبوا الآن واستمتعوا بمنتجاتنا"
};
(function(){function clean(){try{var re=/عروض|كومبو|offers|combo/i;document.querySelectorAll('.mu-section').forEach(function(s){if(/عروض|كومبو/.test(s.textContent))s.style.display='none';});document.querySelectorAll('h1,h2,h3,h4,h5').forEach(function(h){if(re.test(h.textContent)){var sec=h.closest('section');if(sec){sec.style.display='none';}else{h.style.display='none';var n=h.nextElementSibling;while(n&&n.tagName==='ARTICLE'){n.style.display='none';n=n.nextElementSibling;}}}});document.querySelectorAll('button,a').forEach(function(b){if(re.test(b.textContent)&&b.textContent.length<40)b.style.display='none';});}catch(e){}}function start(){clean();setInterval(clean,400);}if(document.body)start();else document.addEventListener('DOMContentLoaded',start);})();
