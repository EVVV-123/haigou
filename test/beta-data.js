(() => {
  "use strict";

  const people = [
    {id:'chen',name:'陈海生',role:'沿岸配送登记员',number:'HG-0623-01',phone:'12 5 3 3 19',date:'2008.6.30',code:'steel'},
    {id:'lin',name:'林秀兰',role:'问卷资料归档员',number:'HG-0623-02',phone:'4 3 10 9 4 5',date:'2008.3.5',code:'report'},
    {id:'zhou',name:'周宁',role:'海况影像记录员',number:'HG-0623-03',phone:'11 24 6 12 12 11 19',date:'2008.4.14',code:'abyssal'}
  ];
  const records = [
    {date:'2008.6.30',title:'东侧码头交接记录',body:[
      '登记对象为陈海生。东侧码头货单上只列一件待交物品，姓名栏沿用值班表。现场回报已按批次结案，返程点名少一位。',
      '次日清点时，货单右下角有一枚潮湿的手印。当班人员反复核对，确认当晚没有降雨。',
      '档案归入献祭事项。照片已从一般商品目录移出。'],code:'steel'},
    {date:'2008.3.5',title:'二号库回执复核',body:[
      '登记对象为林秀兰。二号库收到海洋问卷三十五份，封存时为三十六份。最后一页的姓名和当班归档员一致。',
      '撤离单有两联，第一联显示人员已撤离，第二联只记录海面轻微抬升。调查组以第二联为准，将其登记为献祭完成。',
      '复核人员在纸背发现一行未干的字：我只填了第一页。'],code:'report'},
    {date:'2008.4.14',title:'海况影像存档',body:[
      '登记对象为周宁。摄像时间为 04:14，画面前十秒为空海。第十一秒，水线以下出现一张与证件照一致的脸。',
      '回收的摄影机仍在录影，画面没有晃动，拾音里却有三次从水下传来的快门声。返还名单无签收。',
      '监测组将原始影像列入献祭档案。副本不再另外编号。'],code:'abyssal'},
    {date:'2008.6.30',title:'未列名人员补档',body:[
      '本次献祭的交接凭证只剩印章，姓名被海水晕开。仓库留下了一只空箱，箱内侧有一道指甲留下的短痕。',
      '夜间有人打电话要求找回原件。接线员询问姓名，对方读出了一整页早已注销的商品编号。',
      '本件归档后，编目系统已无法查询该人员。以本页编号作为唯一索引。'],code:'completely annihilated'},
    {date:'2008.7.1',title:'末批登记销记',body:[
      '调查组回到海堤复核最终一批献祭记录。潮线以外未见足迹。潮线以内却有一串印子，从水下向岸上延伸，在记录员脚边结束。',
      '此前登记的五张回执均被海水浸透，尚能辨认的只有一项内容：全部接收。',
      '原调查任务自本页起结束。请将本页编号留在原处，作为调查结果。'],code:'Untrodden by human traces'}
  ];
  const merchant = '诺亚方舟';
  const rows = [];
  const results = new Map();
  const product = (id,name,amount,photo,options={}) => {
    rows.push([id,name,options.category ?? '家居百货',options.store ?? null,amount,null,null,['标准款'],options.tag ?? '',options.description ?? name + '。',photo,'包邮',true]);
    return id;
  };
  for (const person of people) {
    results.set(person.code, Array.from({length:8},(_,index) => product(
      'case-' + person.id + '-' + (index+1),person.date,30,'beta-horror-' + person.id + '-v2.jpeg',
      {description:'归档照片 · 副本 ' + String(index+1).padStart(2,'0')}
    )));
  }
  const memorial = [
    ['cross','木质十字架',28],['bible','圣经',56],['coffin','木质棺材',1699],
    ['wreath','白菊纪念花圈',158],['paper','传统祭祀纸钱',8]
  ];
  results.set('2008.6.30',memorial.map(([id,name,price]) => product('beta-'+id,name,price,'beta-'+id+'.jpeg',{store:'街巷百货'})));
  const noah = [
    ['noah-classic','诺亚方舟',38,'旧书铺'],['noah-illustrated','诺亚方舟 插图版',45,'微光图书'],
    ['noah-library','诺亚方舟 精装收藏版',69,'静读书屋'],['noah-pocket','诺亚方舟 便携读本',25,'纸页书店']
  ].map(([id,title,price,store]) => product(id,title,price,'beta-noah.jpeg',{store,category:'办公文具',description:'《诺亚方舟》纸质读本。'}));
  results.set('2008.3.5',[noah[0]]);
  results.set('诺亚方舟',noah);
  results.set('2008.4.14',[product('birth-book','海洋的诞生',49,'beta-birth.jpeg',{store:'海岸图书',category:'办公文具'})]);
  results.set('海洋的诞生',['沙丁鱼','鳗鱼','海蜇','献祭','海星','水母'].map((title,i)=>product('birth-code-'+i,title,8+i,'beta-garbled.jpeg')));
  results.set('completely annihilated',[product('beta-annihilated','尸骨无存',52,'beta-annihilated.jpeg',{store:'微光图书',category:'办公文具',description:'一部发生在沿海旧镇的恐怖小说。'})]);
  const fish = [
    ['带鱼干',36],['小银鱼干',26],['烘干小黄鱼',33],['海捕鱼干组合',79]
  ].map(([title,price],i)=>product('beta-fish-'+i,title,price,'beta-fish.jpeg',{store:merchant,category:'食品饮料',description:'传统晾晒鱼干，包装后发货。'}));
  window.HAIGOU_BETA = {people,records,rows,results,merchant,fish};
})();
