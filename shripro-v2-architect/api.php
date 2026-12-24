<?php
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>!empty($_SERVER['HTTPS'])]);
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$D=__DIR__.'/data/'; $U=__DIR__.'/uploads/';
if(!is_dir($D))@mkdir($D,0755,true);
if(!is_dir($U))@mkdir($U,0755,true);

function rd($f,$d){global $D;$p=$D.$f;return is_file($p)?(json_decode(file_get_contents($p),true)??$d):$d;}
function wr($f,$v){global $D;file_put_contents($D.$f,json_encode($v,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES),LOCK_EX);}
function out($v,$c=200){http_response_code($c);echo json_encode($v,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);exit;}
function err($m,$c=400){out(['error'=>$m],$c);}
function hit($k,$max,$win){
  $t=rd('rate.json',[]);$n=time();
  $t[$k]=array_values(array_filter($t[$k]??[],function($x)use($n,$win){return $x>$n-$win;}));
  if(count($t[$k])>=$max)return false;
  $t[$k][]=$n;wr('rate.json',$t);return true;
}
function s($v,$n){return mb_substr(trim((string)$v),0,$n);}
function cleanUrl($u){
  $u=s($u,500);
  if($u==='')return '';
  if(preg_match('~^(https?://|uploads/|assets/)~i',$u))return $u;
  return '';
}
function cleanHex($c,$def=''){
  $c=trim((string)$c);
  return preg_match('/^#[0-9a-fA-F]{3,8}$/',$c)?$c:$def;
}

$a=$_GET['a']??''; $ip=$_SERVER['REMOTE_ADDR']??'0'; $isAdmin=!empty($_SESSION['u']);
if(empty($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(16));

if($_SERVER['REQUEST_METHOD']==='GET'){
  if($a==='public'){
    $c=rd('content.json',[]);
    $payload=json_encode([
      'config'=>(object)($c['config']??[]),
      'theme'=>(object)($c['theme']??[]),
      'sections'=>(object)($c['sections']??[]),
      'products'=>$c['products']??null,
      'gallery'=>$c['gallery']??null,
      'why'=>$c['why']??null,
      'process'=>$c['process']??null
    ],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
    $etag='"'.md5($payload).'"';
    header('Cache-Control: public, max-age=60, must-revalidate');
    header('ETag: '.$etag);
    if(trim($_SERVER['HTTP_IF_NONE_MATCH']??'')===$etag){http_response_code(304);exit;}
    echo $payload;
    exit;
  }
  if($a==='status')out(['setup'=>!is_file($D.'admin.json'),'auth'=>$isAdmin,'csrf'=>$_SESSION['csrf']]);
  if($a==='get'&&$isAdmin)out(['content'=>(object)rd('content.json',[]),'enquiries'=>rd('enquiries.json',[]),'user'=>$_SESSION['u']]);
  err('Not found',404);
}

$in=json_decode(file_get_contents('php://input'),true)?:[];

if($a==='enquiry'){
  if(!empty($in['website']))out(['ok'=>true]);
  if(!hit('e'.$ip,20,3600))err('Too many requests',429);
  $e=[
    'id'=>bin2hex(random_bytes(6)),
    'time'=>date('c'),
    'status'=>'new',
    'name'=>s($in['name']??'',100),
    'phone'=>s($in['phone']??'',30),
    'email'=>s($in['email']??'',120),
    'product'=>s($in['product']??'',100),
    'subproduct'=>s($in['subproduct']??'',120),
    'quantity'=>s($in['quantity']??'',100),
    'location'=>s($in['location']??'',150),
    'message'=>s($in['message']??'',2000)
  ];
  if(!$e['name']||!$e['phone']||!$e['product'])err('Missing fields');
  $l=rd('enquiries.json',[]);array_unshift($l,$e);wr('enquiries.json',array_slice($l,0,2000));out(['ok'=>true]);
}

if($a==='setup'){
  if(is_file($D.'admin.json'))err('Already set up',403);
  $u=s($in['user']??'',40);$p=(string)($in['pass']??'');
  if(strlen($u)<3||strlen($p)<8)err('Username 3+ aur password 8+ characters ka hona chahiye');
  wr('admin.json',['user'=>$u,'hash'=>password_hash($p,PASSWORD_DEFAULT)]);
  session_regenerate_id(true);$_SESSION['u']=$u;out(['ok'=>true]);
}

if($a==='login'){
  if(!hit('l'.$ip,8,900))err('Bahut attempts hue. 15 minute baad try karo.',429);
  $ad=rd('admin.json',null);
  if(!$ad||($in['user']??'')!==$ad['user']||!password_verify((string)($in['pass']??''),$ad['hash']))err('Galat username ya password',401);
  session_regenerate_id(true);$_SESSION['u']=$ad['user'];out(['ok'=>true]);
}

if(!$isAdmin)err('Login required',401);
if(!hash_equals($_SESSION['csrf'],$_SERVER['HTTP_X_CSRF']??''))err('Session expire ho gaya, page refresh karo',403);

switch($a){
case 'logout': session_destroy();out(['ok'=>true]);
case 'save':
  $rawCfg=(array)($in['config']??[]);
  $cf=[];
  foreach(['phone','whatsapp','email','address','hours','siteName','siteAccent','tagline','metaTitle','metaDesc','logoMode','copyright'] as $k){
    $cf[$k]=s($rawCfg[$k]??'',300);
  }
  $cf['logo']=cleanUrl($rawCfg['logo']??'');
  $cf['favicon']=cleanUrl($rawCfg['favicon']??'');
  $cf['logoHeight']=max(20,min(96,(int)($rawCfg['logoHeight']??38)));
  $cf['showWhatsappFloat']=!empty($rawCfg['showWhatsappFloat']);
  $soc=[];
  foreach(['instagram','facebook','linkedin','youtube','maps'] as $sk){
    $su=s(($rawCfg['social'][$sk]??''),300);
    if(preg_match('~^https?://~i',$su))$soc[$sk]=$su;
  }
  $cf['social']=$soc;

  $rawTh=(array)($in['theme']??[]);
  $th=[
    'preset'=>s($rawTh['preset']??'midnight',40),
    'mode'=>($rawTh['mode']??'dark')==='light'?'light':'dark',
    'bg'=>cleanHex($rawTh['bg']??''),
    'bg2'=>cleanHex($rawTh['bg2']??''),
    'panel'=>cleanHex($rawTh['panel']??''),
    'ink'=>cleanHex($rawTh['ink']??''),
    'muted'=>cleanHex($rawTh['muted']??''),
    'accent'=>cleanHex($rawTh['accent']??''),
    'accentInk'=>cleanHex($rawTh['accentInk']??''),
    'headingFont'=>s($rawTh['headingFont']??'Plus Jakarta Sans',60),
    'bodyFont'=>s($rawTh['bodyFont']??'Inter',60),
    'fontSize'=>max(14,min(19,(int)($rawTh['fontSize']??16))),
    'radius'=>max(0,min(20,(int)($rawTh['radius']??8)))
  ];

  $rawSec=(array)($in['sections']??[]);
  $sec=[];
  $secStr=function($arr,$keys){
    $o=[];
    foreach($keys as $k)$o[$k]=s($arr[$k]??'',1200);
    return $o;
  };
  if(isset($rawSec['nav'])){
    $nv=(array)$rawSec['nav'];
    $sec['nav']=$secStr($nv,['home','products','why','contact','ctaText']);
    $sec['nav']['showHome']=!isset($nv['showHome'])||!empty($nv['showHome']);
    $sec['nav']['showProducts']=!isset($nv['showProducts'])||!empty($nv['showProducts']);
    $sec['nav']['showWhy']=!isset($nv['showWhy'])||!empty($nv['showWhy']);
    $sec['nav']['showContact']=!isset($nv['showContact'])||!empty($nv['showContact']);
  }
  if(isset($rawSec['hero'])){
    $hr=(array)$rawSec['hero'];
    $sec['hero']=$secStr($hr,['eyebrow','title','highlight','sub','btnPrimary','btnSecondary','stampTop','stampText','metaLeft','metaRight']);
    $sec['hero']['bgImg']=cleanUrl($hr['bgImg']??'');
    $sec['hero']['showStamp']=!isset($hr['showStamp'])||!empty($hr['showStamp']);
    $sec['hero']['show3d']=!isset($hr['show3d'])||!empty($hr['show3d']);
  }
  if(isset($rawSec['story3d'])){
    $st=(array)$rawSec['story3d'];
    $sec['story3d']=$secStr($st,['eyebrow','title','highlight','sub','panel1Small','panel1Title','panel2Small','panel2Title']);
    $sec['story3d']['enabled']=!isset($st['enabled'])||!empty($st['enabled']);
  }
  if(isset($rawSec['marquee'])){
    $mq=(array)$rawSec['marquee'];
    $items=[];
    foreach((array)($mq['items']??[]) as $it){$t=s($it,80);if($t!=='')$items[]=$t;}
    $sec['marquee']=['enabled'=>!isset($mq['enabled'])||!empty($mq['enabled']),'items'=>array_slice($items,0,30)];
  }
  if(isset($rawSec['about'])){
    $ab=(array)$rawSec['about'];
    $sec['about']=$secStr($ab,['eyebrow','title','highlight','body','btnText','caption']);
    $sec['about']['img']=cleanUrl($ab['img']??'');
    $sec['about']['enabled']=!isset($ab['enabled'])||!empty($ab['enabled']);
  }
  if(isset($rawSec['homeProducts'])){
    $hp=(array)$rawSec['homeProducts'];
    $sec['homeProducts']=$secStr($hp,['eyebrow','title','highlight','sub']);
    $sec['homeProducts']['enabled']=!isset($hp['enabled'])||!empty($hp['enabled']);
  }
  if(isset($rawSec['productsPage'])){
    $pp=(array)$rawSec['productsPage'];
    $sec['productsPage']=$secStr($pp,['eyebrow','title','highlight','sub']);
  }
  if(isset($rawSec['whyPage'])){
    $wp=(array)$rawSec['whyPage'];
    $sec['whyPage']=$secStr($wp,['whyEyebrow','whyTitle','whyHighlight','procEyebrow','procTitle','procHighlight']);
  }
  if(isset($rawSec['galleryPage'])){
    $gp=(array)$rawSec['galleryPage'];
    $sec['galleryPage']=$secStr($gp,['eyebrow','title','highlight','note']);
    $sec['galleryPage']['enabled']=!isset($gp['enabled'])||!empty($gp['enabled']);
  }
  if(isset($rawSec['cta'])){
    $ct=(array)$rawSec['cta'];
    $sec['cta']=$secStr($ct,['eyebrow','title','highlight','sub','btnPrimary','btnSecondary','btnWhatsapp']);
    $sec['cta']['bgImg']=cleanUrl($ct['bgImg']??'');
    $sec['cta']['enabled']=!isset($ct['enabled'])||!empty($ct['enabled']);
  }
  if(isset($rawSec['contactPage'])){
    $cp=(array)$rawSec['contactPage'];
    $sec['contactPage']=$secStr($cp,['eyebrow','title','highlight','sub','formTitle','formSub']);
  }
  if(isset($rawSec['footer'])){
    $ft=(array)$rawSec['footer'];
    $sec['footer']=$secStr($ft,['intro','col1Title','col2Title','col3Title','taglineRight']);
  }

  $pr=null;
  if(isset($in['products'])&&is_array($in['products'])&&count($in['products'])>0){
    $pr=[];
    foreach($in['products'] as $p){
      $n=s($p['name']??'',80);if($n==='')continue;
      $i=cleanUrl($p['img']??'');
      $mo=[];
      foreach((array)($p['more']??[]) as $u){$u=cleanUrl($u);if($u!=='')$mo[]=$u;}
      $subs=[];
      foreach((array)($p['subs']??[]) as $sb){
        $sn=s($sb['name']??'',100);if($sn==='')continue;
        $subs[]=[
          'name'=>$sn,
          'spec'=>s($sb['spec']??'',100),
          'price'=>s($sb['price']??'',60),
          'desc'=>s($sb['desc']??'',300),
          'img'=>cleanUrl($sb['img']??'')
        ];
      }
      $pr[]=[
        'name'=>$n,
        'desc'=>s($p['desc']??'',400),
        'img'=>$i,
        'more'=>array_slice($mo,0,12),
        'visible'=>!isset($p['visible'])||!empty($p['visible']),
        'subs'=>array_slice($subs,0,50)
      ];
    }
  }

  $ga=null;
  if(isset($in['gallery'])&&is_array($in['gallery'])&&count($in['gallery'])>0){
    $ga=[];
    foreach($in['gallery'] as $g){
      $u=cleanUrl($g['img']??'');if($u==='')continue;
      $ga[]=['img'=>$u,'cap'=>s($g['cap']??'',80)];
    }
    $ga=array_slice($ga,0,40);
  }

  $wh=null;
  if(isset($in['why'])&&is_array($in['why'])&&count($in['why'])>0){
    $wh=[];
    foreach($in['why'] as $w){
      $wt=s($w['title']??'',100);if($wt==='')continue;
      $wh[]=['num'=>s($w['num']??'',10),'title'=>$wt,'desc'=>s($w['desc']??'',300)];
    }
  }

  $pc=null;
  if(isset($in['process'])&&is_array($in['process'])&&count($in['process'])>0){
    $pc=[];
    foreach($in['process'] as $st){
      $stitle=s($st['title']??'',100);if($stitle==='')continue;
      $pc[]=['num'=>s($st['num']??'',10),'title'=>$stitle,'desc'=>s($st['desc']??'',300)];
    }
  }

  wr('content.json',[
    'config'=>$cf,
    'theme'=>$th,
    'sections'=>$sec,
    'products'=>$pr,
    'gallery'=>$ga,
    'why'=>$wh,
    'process'=>$pc
  ]);
  out(['ok'=>true]);

case 'reset_all':
  if(is_file($D.'content.json'))@unlink($D.'content.json');
  out(['ok'=>true]);

case 'upload':
  $f=$_FILES['img']??null;
  if(!$f||$f['error']!==0||$f['size']>5*1048576)err('Image 5MB se choti honi chahiye');
  $i=@getimagesize($f['tmp_name']);
  $type=$i[2]??0;
  $ext=[IMAGETYPE_JPEG=>'jpg',IMAGETYPE_PNG=>'png',IMAGETYPE_WEBP=>'webp',IMAGETYPE_GIF=>'gif'][$type]??null;
  if(!$ext)err('Sirf JPG, PNG, WEBP ya GIF allowed hai');
  // Auto-resize & compress JPG/PNG uploads using GD if available
  if(function_exists('imagecreatetruecolor')&&($type===IMAGETYPE_JPEG||$type===IMAGETYPE_PNG)){
    $src=$type===IMAGETYPE_JPEG?@imagecreatefromjpeg($f['tmp_name']):@imagecreatefrompng($f['tmp_name']);
    if($src){
      $w=imagesx($src);$h=imagesy($src);$max=1000;
      $scale=min(1.0,$max/max($w,$h,1));
      $nw=max(1,(int)round($w*$scale));$nh=max(1,(int)round($h*$scale));
      $dst=imagecreatetruecolor($nw,$nh);
      $bg=imagecolorallocate($dst,255,255,255);imagefill($dst,0,0,$bg);
      imagecopyresampled($dst,$src,0,0,0,0,$nw,$nh,$w,$h);
      $n=bin2hex(random_bytes(8)).'.jpg';
      if(imagejpeg($dst,$U.$n,80)){imagedestroy($dst);imagedestroy($src);out(['url'=>'uploads/'.$n]);}
      imagedestroy($dst);imagedestroy($src);
    }
  }
  $n=bin2hex(random_bytes(8)).'.'.$ext;
  if(!move_uploaded_file($f['tmp_name'],$U.$n))err('Upload fail hua',500);
  out(['url'=>'uploads/'.$n]);

case 'enq_update':
  if(!in_array($in['status']??'',['new','contacted','closed'],true))err('Bad status');
  $l=rd('enquiries.json',[]);foreach($l as &$e)if($e['id']===($in['id']??''))$e['status']=$in['status'];wr('enquiries.json',$l);out(['ok'=>true]);

case 'enq_del':
  $l=array_values(array_filter(rd('enquiries.json',[]),function($e)use($in){return $e['id']!==($in['id']??'');}));wr('enquiries.json',$l);out(['ok'=>true]);

case 'passwd':
  $ad=rd('admin.json',null);
  if(!password_verify((string)($in['old']??''),$ad['hash']))err('Purana password galat hai',401);
  if(strlen((string)($in['new']??''))<8)err('Naya password 8+ characters ka ho');
  $ad['hash']=password_hash($in['new'],PASSWORD_DEFAULT);wr('admin.json',$ad);out(['ok'=>true]);
}
err('Not found',404);
