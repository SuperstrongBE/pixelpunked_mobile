type futureshit_Actions = {
  "acc.crt": {
    account:string;
    collectionName:string
  },
  "dev.clraccs": {
    
  },
  "dev.clrcfg": {
    
  },
  "dev.clrposts": {
    
  },
  "dev.clrtckts": {
    
  },
  "escrw.paygen": {
    account:string
  },
  "gov.chcfg": {
    config:{
  generationPrice:string;
platformFees:number  
}
  },
  "post.add": {
    account:string;
    image:string;
    title:string;
    description:string;
    mintPrice:string
  },
  "post.mint": {
    account:string;
    postKey:number
  }
}

export const futureshit = {
  acc_crt:(authorization:Authorization[],data:futureshit_Actions['acc.crt']):XPRAction<'acc.crt'>=>({
	account:'futureshit',
	name:'acc.crt',
	authorization,
data}),
 dev_clraccs:(authorization:Authorization[],data:futureshit_Actions['dev.clraccs']):XPRAction<'dev.clraccs'>=>({
	account:'futureshit',
	name:'dev.clraccs',
	authorization,
data}),
 dev_clrcfg:(authorization:Authorization[],data:futureshit_Actions['dev.clrcfg']):XPRAction<'dev.clrcfg'>=>({
	account:'futureshit',
	name:'dev.clrcfg',
	authorization,
data}),
 dev_clrposts:(authorization:Authorization[],data:futureshit_Actions['dev.clrposts']):XPRAction<'dev.clrposts'>=>({
	account:'futureshit',
	name:'dev.clrposts',
	authorization,
data}),
 dev_clrtckts:(authorization:Authorization[],data:futureshit_Actions['dev.clrtckts']):XPRAction<'dev.clrtckts'>=>({
	account:'futureshit',
	name:'dev.clrtckts',
	authorization,
data}),
 escrw_paygen:(authorization:Authorization[],data:futureshit_Actions['escrw.paygen']):XPRAction<'escrw.paygen'>=>({
	account:'futureshit',
	name:'escrw.paygen',
	authorization,
data}),
 gov_chcfg:(authorization:Authorization[],data:futureshit_Actions['gov.chcfg']):XPRAction<'gov.chcfg'>=>({
	account:'futureshit',
	name:'gov.chcfg',
	authorization,
data}),
 post_add:(authorization:Authorization[],data:futureshit_Actions['post.add']):XPRAction<'post.add'>=>({
	account:'futureshit',
	name:'post.add',
	authorization,
data}),
 post_mint:(authorization:Authorization[],data:futureshit_Actions['post.mint']):XPRAction<'post.mint'>=>({
	account:'futureshit',
	name:'post.mint',
	authorization,
data}) 
} 
type futureshit_Tables = {
  "AccountsTable": {
    owner:string;
    collection:string;
    escrowed:string
  },
  "ConfigTable": {
    key:number;
    config:{
  generationPrice:string;
platformFees:number  
}
  },
  "PostsTable": {
    key:number;
    owner:string;
    title:string;
    description:string;
    collection:string;
    templateId:number;
    mintPrice:string
  },
  "TicketsTable": {
    account:string;
    availableMints:number
  }
}


    export type Authorization = {
      actor: string;
      permission: "active"|"owner"|string;
  }

    export type XPRAction<A extends keyof (futureshit_Actions)>={
      account: 'futureshit';
      name: A;
      authorization: Authorization[];
      data: futureshit_Actions[A]; 
    }
  
export type Tables<TableName extends keyof (futureshit_Tables)> = futureshit_Tables[TableName];
export type Actions<ActionName extends keyof (futureshit_Actions)> = futureshit_Actions[ActionName];
export function futureshit_actionParams<ActionName extends keyof (futureshit_Actions)>(actionPrams: futureshit_Actions[ActionName]):(object|number|string |number[]|string[])[]{return Object.values(actionPrams)}
