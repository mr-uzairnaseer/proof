const p={info:["GettingStarted","Promotional","Notification"],warning:["Warning"],danger:["ActionRequired","AccountHold"]},g=(a,s)=>s==="very_top"?"warning":Object.keys(p).indexOf(a)!==-1?a:Object.keys(p).reduce((i,e)=>p[e].includes(a)?e:i,"info");function l(a,s,i,e){a&&typeof window<"u"&&a.track({sublocation:"smf",event:s,label:i,data:{template_uid:e}})}class u{catchError(s){return s.response?Promise.reject(s.response.statusText):Promise.reject(s)}constructor(s){this.api=s}}class y extends u{retrieveGQL({location:s,url:i,visitorId:e,isStrictOrder:t}){let r=`displayLocation:"${s}", url:"${i}"`;return t&&(r+=", strictOrder:true"),e?`{
      visitor {
        siteMessage(${r}, visitorId:"${e}") {
          title
          templateUid: templateId
          content
          dismissible
          displayLocation
          severity
        }
      }
    }`:`{
      siteMessage(${r}) {
        title
        templateUid: templateId
        content
        dismissible
        displayLocation
        severity
      }
    }`}dismissGQL({templateUid:s,visitorId:i}){return i?`mutation {
      siteMessageDismissedVisitor(templateId:"${s}", visitorId:"${i}")
    }`:`mutation {
      siteMessageDismissed(templateId:"${s}")
    }`}displayGQL({templateUid:s,visitorId:i}){return i?`mutation {
      siteMessageDisplayedVisitor(templateId:"${s}", visitorId:"${i}")
    }`:`mutation {
      siteMessageDisplayed(templateId:"${s}")
    }`}retrieve({orgUid:s,location:i,url:e,visitorId:t,isStrictOrder:r}){return this.api.headers(s?{"X-Upwork-API-TenantId":s}:{}).options({requestAlias:`smf.retrieve.${i}`}).post({query:this.retrieveGQL({orgUid:s,location:i,url:e,visitorId:t,isStrictOrder:r})}).res(n=>n&&n.status===200?n.json().then((c={})=>c.error?{}:(t?c.data.visitor.siteMessage:c.data.siteMessage)||{}):{}).catch(this.catchError)}dismiss({templateUid:s,visitorId:i}){return this.api.options({requestAlias:"smf.dismiss"}).post({query:this.dismissGQL({templateUid:s,visitorId:i})}).res().catch(this.catchError)}display({templateUid:s,visitorId:i}){var e,t;return(t=(e=this.api).options)==null?void 0:t.call(e,{requestAlias:"smf.display"}).post({query:this.displayGQL({templateUid:s,visitorId:i})}).res().catch(this.catchError)}}const h=a=>new y(a),v="/api/v3/site-messaging/person-messages/top-priority/org/:orgUid/display-location/:location",M="/api/v3/site-messaging/person-messages/templates/:templateUid/dismissals",E="/api/v3/site-messaging/person-messages/templates/:templateUid/displays";class S extends u{retrieve({orgUid:s,location:i,url:e,isStrictOrder:t}){return this.api.url(v.replace(":orgUid",s).replace(":location",i)).query({...e?{url:e}:{},...t?{"strict-order":!0}:{}}).get().res(r=>r&&r.status===200?r.json():{}).catch(this.catchError)}dismiss({templateUid:s}){return this.api.url(M.replace(":templateUid",s)).post().res().catch(this.catchError)}display({templateUid:s}){return this.api.url(E.replace(":templateUid",s)).post().res().catch(this.catchError)}}const A=a=>new S(a),d=async({http:a,graphql:s=!1})=>s?h(a({handleApiErrors:!1,warnOnErrors:i=>{var e;return((e=i==null?void 0:i.errors)==null?void 0:e.some(t=>{var r,n;return((r=t==null?void 0:t.extensions)==null?void 0:r.code)==="504"&&((n=t==null?void 0:t.path)==null?void 0:n.includes("siteMessage"))}))||!1}})):A(a({handleApiErrors:!1})),I=({http:a,graphql:s,tracker:i})=>({namespaced:!0,state:{messages:{}},getters:{getMessages:e=>t=>Object.values(e.messages).filter(r=>r.displayLocation===t)},mutations:{setMessages:(e,{message:t})=>{e.messages={...e.messages,[t.templateUid]:t}},removeMessage:(e,{templateUid:t})=>{delete e.messages[t],e.messages={...e.messages}}},actions:{RETRIEVE:async({commit:e},{location:t,orgUid:r,url:n,visitorId:c,isStrictOrder:m})=>{const f=await d({http:a,graphql:s});try{const o=await f.retrieve({orgUid:r,location:t,url:n,visitorId:c,isStrictOrder:m});o&&o.templateUid&&o.severity&&(o.type=g(o.severity,t),e("smf/setMessages",{message:o},{root:!0}))}catch{}},DISMISS:async({commit:e},{templateUid:t,visitorId:r,isUserAction:n})=>{await(await d({http:a,graphql:s})).dismiss({templateUid:t,visitorId:r}),e("smf/removeMessage",{templateUid:t},{root:!0}),l(i,"click",n?"smf_dismissed_by_user":"smf_dismissed_from_outside",t)},DISPLAY:async(...e)=>{const t=await d({http:a,graphql:s});e[1]&&e[1].templateUid&&(await t.display({templateUid:e[1].templateUid,visitorId:e[1].visitorId}),l(i,"impression","smf_impression",e[1].templateUid))},REMOVEMESSAGE:({commit:e},{templateUid:t})=>{e("smf/removeMessage",{templateUid:t},{root:!0})}}});function L(a,s,i,e){if(a.hasModule("smf"))return;const t=I({http:i,tracker:e,graphql:s});a.registerModule("smf",t,{preserveState:!!a.state.smf})}export{L as r,l as s};
//# sourceMappingURL=https://upwork-usw2-staging-assets-jsmaps.s3.us-west-2.amazonaws.com/MonetizationUiNuxt/_nuxt/store.DdWukfCd.js.map
