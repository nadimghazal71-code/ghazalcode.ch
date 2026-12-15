// Small, uncompressed ZIP writer. Workbooks use inline text, never executable cell input.
'use strict';
const workbook = (() => {
  const utf = new TextEncoder();
  function pack(...fields) {
    const bytes = new Uint8Array(fields.reduce((n,v)=>n+(Array.isArray(v)?4:2),0));
    const view = new DataView(bytes.buffer);
    let offset=0;
    for(const field of fields) {
      if(Array.isArray(field)){ view.setUint32(offset,field[0],true); offset+=4; }
      else { view.setUint16(offset,field,true); offset+=2; }
    }
    return bytes;
  }
  function crc32(bytes){
    let c=-1;
    for(const b of bytes){
      c^=b;
      for(let i=0;i<8;i++) c=(c>>>1)^((c&1)?0xedb88320:0);
    }
    return ~c;
  }
  function zip(files){
    const entries=[],directory=[];
    let offset=0;
    for(const [path,data] of files){
      const name=utf.encode(path), bytes=typeof data==='string'?utf.encode(data):data;
      const shared=[20,2048,0,0,33,[crc32(bytes)],[bytes.length],[bytes.length],name.length,0];
      const local=pack([0x04034b50],...shared);
      entries.push(local,name,bytes);
      directory.push(pack([0x02014b50],20,...shared,0,0,0,[0],[offset]),name);
      offset+=local.length+name.length+bytes.length;
    }
    const length=directory.reduce((n,v)=>n+v.length,0);
    const result=new Uint8Array(offset+length+22);
    let pos=0;
    for(const part of [...entries,...directory,pack([0x06054b50],0,0,files.length,files.length,[length],[offset],0)]){
      result.set(part,pos); pos+=part.length;
    }
    return result;
  }
  const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function make(rows){
    const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const types='application/vnd.openxmlformats-officedocument.spreadsheetml.';
    const link=(type,path)=>`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/${type}" Target="${path}"/></Relationships>`;
    const cells=rows.map((row,i)=>`<row r="${i+1}">${row.map(v=>typeof v==='number'?`<c><v>${v}</v></c>`:`<c t="inlineStr"><is><t>${xml(v)}</t></is></c>`).join('')}</row>`).join('');
    return zip([
      ['[Content_Types].xml',`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${types}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${types}worksheet+xml"/></Types>`],
      ['_rels/.rels',link('officeDocument','xl/workbook.xml')],
      ['xl/workbook.xml',`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets><sheet name="Laundry" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ['xl/_rels/workbook.xml.rels',link('worksheet','worksheets/sheet1.xml')],
      ['xl/worksheets/sheet1.xml',`<worksheet xmlns="${ns}"><cols><col min="1" max="30" width="24" customWidth="1"/></cols><sheetData>${cells}</sheetData></worksheet>`]
    ]);
  }
  function download(files,name){
    const a=document.createElement('a');
    a.download=name||files[0][0];
    const data=name?zip(files):files[0][1];
    a.href=URL.createObjectURL(new Blob([data],{type:name?'application/zip':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  return {make,download};
})();
