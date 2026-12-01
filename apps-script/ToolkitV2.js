/* Version 2 uses separate property keys/documents. No legacy document or sharing mutation. */
function toolkitV2Config_(course,module){
  var data=JSON.parse(HtmlService.createHtmlOutputFromFile('ToolkitCatalog').getContent());
  var c=data.courses.filter(function(c){return c.id===course;})[0];
  var m=c&&c.modules.filter(function(m){return m.id===module;})[0];
  if(!m)throw Error('Choose a valid Toolkit course and module.');
  return {course:c,module:m};
}
function toolkitV2Key_(c,m){return 'toolkitV2_'+c+'_'+m+'_doc';}
function toolkitV2Clean_(c,m,draft){
  var cfg=toolkitV2Config_(c,m);
  if(!draft||draft.version!==2||draft.course!==c||draft.module!==m||!draft.fields||Array.isArray(draft.fields))throw Error('Draft does not match this workspace.');
  var clean={version:2,course:c,module:m,fields:{},checks:{},wise:{},updatedAt:new Date().toISOString()};
  cfg.module.fields.forEach(function(f){var value=draft.fields[f.id]||'';if(typeof value!=='string'||value.length>25000)throw Error('Review the length or format of '+f.label+'. No text was saved.');clean.fields[f.id]=value;});
  if(cfg.module.wise){for(var i=0;i<3;i++){var text=(draft.wise||{})[i]||'';if(typeof text!=='string'||text.length>25000)throw Error('Review WISE note length.');clean.wise[i]=text;}}
  cfg.module.checks.forEach(function(_,i){clean.checks[i]=!!(draft.checks||{})[i];});
  if(JSON.stringify(clean).length>600000)throw Error('This draft is too large for a Drive working copy. Download the portable draft instead.');
  return clean;
}
function toolkitV2Load(course,module){
  toolkitV2Config_(course,module);
  var props=PropertiesService.getUserProperties(),id=props.getProperty(toolkitV2Key_(course,module));
  if(!id){
    var legacy=course==='healthed445'?props.getProperty('health445M'+module.slice(1)+'DocId'):null;
    return {exists:false,legacyUrl:legacy?DriveApp.getFileById(legacy).getUrl():null};
  }
  var doc=DocumentApp.openById(id),marker='TOOLKIT_V2_DATA:';
  var line=doc.getBody().getText().split('\n').filter(function(s){return s.indexOf(marker)===0;})[0];
  if(!line)throw Error('The saved working copy has no reopen data. Your browser draft is unchanged.');
  var draft=JSON.parse(Utilities.newBlob(Utilities.base64Decode(line.slice(marker.length))).getDataAsString());
  return {exists:true,draft:toolkitV2Clean_(course,module,draft),url:doc.getUrl()};
}
function toolkitV2Save(course,module,draft){
  var cfg=toolkitV2Config_(course,module),clean=toolkitV2Clean_(course,module,draft);
  var lock=LockService.getUserLock();lock.waitLock(10000);
  try{
    var props=PropertiesService.getUserProperties(),key=toolkitV2Key_(course,module),id=props.getProperty(key),doc;
    if(id)doc=DocumentApp.openById(id); // Fail visibly rather than silently create a duplicate.
    else{
      var folderProp=course==='healthed445'?'health445Id':'peprof437Id';
      var folderId=props.getProperty(folderProp),folder;
      if(folderId)folder=DriveApp.getFolderById(folderId);
      else{
        var root=getOrCreateRootFolder_('Pre-Student Teaching Toolkit');
        folder=getOrCreateChildFolder_(root,course==='healthed445'?'HEALTHED 445':'PEPROF 437');
        props.setProperty(folderProp,folder.getId());
      }
      doc=DocumentApp.create(cfg.course.title.split(' · ')[0]+' — '+module.toUpperCase()+' '+cfg.module.title+' (working copy)');
      DriveApp.getFileById(doc.getId()).moveTo(folder);props.setProperty(key,doc.getId());
    }
    var body=doc.getBody();body.clear();
    body.appendParagraph(cfg.module.title).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph(cfg.course.title+' | '+module.toUpperCase());
    cfg.module.fields.forEach(function(f){body.appendParagraph(f.label).setHeading(DocumentApp.ParagraphHeading.HEADING2);body.appendParagraph(clean.fields[f.id]||'[Not yet completed]');});
    var encoded=Utilities.base64Encode(Utilities.newBlob(JSON.stringify(clean)).getBytes());
    body.appendParagraph('TOOLKIT_V2_DATA:'+encoded).setFontSize(1).setForegroundColor('#ffffff');
    doc.saveAndClose();return {ok:true,url:DriveApp.getFileById(doc.getId()).getUrl()};
  }finally{lock.releaseLock();}
}
