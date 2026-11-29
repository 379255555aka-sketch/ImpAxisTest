// ImpAxis data. Node syntax: option target ">x" = go to node x, "=id" = result value id.
const AX=[
{n:'Government',s:'a',t:{
a:{q:'Who should hold power in society?',o:[['Everyone, deciding directly','>b'],['Elected representatives','=liberal'],['Experts chosen for competence','=techno'],['A hereditary or single ruling authority','>c'],['No one; people organize themselves','=anarchy']]},
b:{q:'How should direct rule work?',o:[['Public votes on major decisions','=direct'],['Federated local councils','=council']]},
c:{q:'Which form of concentrated rule?',o:[['A crown bound by tradition','=monarchy'],['A single party or leader','=oneparty']]}},
v:{liberal:['Liberal Democracy',10,-20,'Elected government limited by rights and law.'],techno:['Technocracy',5,50,'Rule by experts chosen for competence.'],anarchy:['Anarchism',-30,-100,'No state; voluntary self-organization.'],direct:['Direct Democracy',-10,-50,'The public votes on major decisions.'],council:['Council Democracy',-60,-40,'Federated local councils hold power.'],monarchy:['Monarchism',40,50,'A crown bound by tradition leads the state.'],oneparty:['One-Party Rule',0,90,'A single party or leader holds power.']}},
{n:'Economy',s:'a',t:{
a:{q:'How should the economy be organized?',o:[['Mostly by private markets','>m'],['By the community or workers','>c'],['A balance of market and state','=mixed'],['The state plans production','=planned']]},
m:{q:'What role should the state play in markets?',o:[['Minimal regulation','=market'],['Steer them toward national goals','=corporat']]},
c:{q:'Who should own the means of production?',o:[['Workers in their own workplaces','=coop'],['The whole community, as commons','=commons']]}},
v:{planned:['Planned Economy',-90,60,'The state plans production.'],market:['Free Market',90,-30,'Private markets with minimal regulation.'],mixed:['Mixed Economy',0,0,'Markets balanced with state intervention.'],corporat:['State Capitalism',35,55,'Markets steered by the state toward national goals.'],coop:['Cooperative Economy',-60,-30,'Workers own and run their workplaces.'],commons:['Commons Economy',-75,-45,'Key resources owned by the community.']}},
{n:'Resource Distribution',s:'a',t:{
a:{q:'How should wealth and resources be shared?',o:[['Everyone gets the same','=egalit'],['Everyone gets a guaranteed floor','>f'],['People keep what they earn','>e'],['According to need, not ownership','=communal']]},
f:{q:'What form should the floor take?',o:[['Unconditional cash for all','=ubi'],['Services for those in need','=welfare']]},
e:{q:'How far should ownership be protected?',o:[['Reward effort and talent; limited state role','=merit'],['Property rights are absolute','=propfirst']]}},
v:{egalit:['Equal Outcomes',-85,10,'Everyone receives the same share.'],welfare:['Social Safety Net',-40,-5,'Guaranteed services for those in need.'],ubi:['Basic Income',-30,-30,'Unconditional cash for all.'],merit:['Meritocracy',50,5,'Rewards follow effort and talent.'],propfirst:['Property Rights First',85,-25,'Ownership is absolute; minimal redistribution.'],communal:['From Each, To Each',-95,15,'Resources shared according to need.']}},
{n:'Culture',s:'a',t:{
a:{q:'What role should heritage play in society?',o:[['Preserve it strongly','>p'],['Let cultures mix and evolve','>m'],['Keep it private, separate from the state','=secular']]},
p:{q:'What should the heritage be rooted in?',o:[['Religion','=religious'],['National customs','=tradition'],['Newcomers should adopt it','=assimilation']]},
m:{q:'How should cultures interact?',o:[['Many cultures side by side','=pluralism'],['Actively challenge old norms','=progressive']]}},
v:{tradition:['Traditionalism',45,40,'Preserve national customs and heritage.'],assimilation:['Assimilationism',40,45,'Newcomers adopt the dominant culture.'],pluralism:['Pluralism',-15,-30,'Many cultures coexist side by side.'],progressive:['Cultural Progressivism',-35,-25,'Actively challenge old norms.'],secular:['Secularism',0,-15,'Heritage stays private, separate from the state.'],religious:['Religious Culture',45,55,'Society rooted in religious tradition.']}},
{n:'Social Control',s:'a',t:{
a:{q:'How much should the state regulate private behavior?',o:[['Almost not at all','=freedom'],["Only to protect others' rights",'=civil'],['Some, for the public good','>r'],['A lot, for order and safety','>h']]},
r:{q:'What style of regulation?',o:[['Guide people toward good choices','=paternal'],['Balance liberty and rules','=regulated']]},
h:{q:'How far should control go?',o:[['Monitor threats closely','=security'],['Direct all aspects of life','=totalctl']]}},
v:{freedom:['Maximal Freedom',25,-90,'Almost no state regulation of behavior.'],civil:['Civil Liberties',-5,-60,"Limits only to protect others' rights."],regulated:['Balanced Regulation',0,10,'Rules balance liberty and public good.'],paternal:['Paternalism',0,60,"The state guides people's choices."],security:['Security State',25,80,'Close monitoring of threats.'],totalctl:['Total Control',0,100,'The state directs all aspects of life.']}},
{n:'Social Change',s:'a',t:{
a:{q:'How should society change?',o:[['Rapidly and fundamentally','>r'],['Slowly through reform','=reform'],['Only when clearly necessary','=burkean'],['Hold steady; avoid change','=status'],['Return to how it used to be','=restoration']]},
r:{q:'By what means?',o:[['Overthrow the system','=revolution'],['Transform it quickly through law','=radical']]}},
v:{revolution:['Revolution',-60,30,'Overthrow the system.'],radical:['Radical Reform',-40,0,'Transform society quickly through law.'],reform:['Gradual Reform',-15,-10,'Improve society step by step.'],burkean:['Organic Conservatism',35,0,'Change only when clearly necessary.'],status:['Status Quo',15,10,'Hold steady and avoid change.'],restoration:['Restoration',55,45,'Return to how things used to be.']}},
{n:'Philosophy',s:'a',t:{
a:{q:'What should guide a just society?',o:[['The greatest good for the most people','=util'],['Individual rights above all','>i'],['Duties to the community','>c'],['Cultivating virtue and character','=virtue']]},
i:{q:'What grounds those rights?',o:[['Self-ownership and liberty','=individual'],['Universal dignity','=rights']]},
c:{q:'What kind of community?',o:[['The collective comes first','=collectiv'],['Local shared bonds','=commun']]}},
v:{util:['Utilitarianism',-5,10,'The greatest good for the most people.'],individual:['Individualism',45,-60,'Self-ownership and liberty come first.'],rights:['Rights-Based Ethics',-10,-40,'Universal rights and dignity.'],collectiv:['Collectivism',-55,45,"The collective's needs come first."],commun:['Communitarianism',5,20,'Shared bonds and local community.'],virtue:['Virtue Ethics',30,30,'Cultivate character and virtue.']}},
{n:'Technological Stance',s:'a',t:{
a:{q:'How should society treat new technology?',o:[['Embrace it fast','>e'],['Embrace it under strong rules','=regtech'],['Adopt slowly and cautiously','=caution'],['Reject it for simpler living','=primitivist']]},
e:{q:'Who should lead tech progress?',o:[['Open and free to all','=opentech'],['Markets','=techopt'],['Merge humans and machines','=transhum']]}},
v:{regtech:['Regulated Technology',-10,30,'Embrace tech under strong rules.'],opentech:['Open Technology',-10,-50,'Tech free and open to all.'],techopt:['Techno-Optimism',30,-10,'Markets drive rapid progress.'],transhum:['Transhumanism',5,-30,'Merge humans and machines.'],caution:['Technological Caution',-15,20,'Adopt new tech slowly.'],primitivist:['Primitivism',-30,-30,'Reject tech for simpler living.']}},
{n:'Foreign Policy',s:'a',t:{
a:{q:'How should your country act abroad?',o:[['Stay out of foreign affairs','>i'],['Work through international institutions','=multi'],['Act decisively to defend interests','>x'],['Avoid war entirely','=pacifism']]},
i:{q:'What kind of withdrawal?',o:[['Neutral and self-reliant','=isolation'],['Non-aligned but trading with all','=nonalign']]},
x:{q:'How assertive?',o:[['Defend allies and values abroad','=intervention'],['Be the dominant power','=hegemony']]}},
v:{isolation:['Isolationism',20,25,'Stay out of foreign affairs.'],nonalign:['Non-Alignment',0,0,'Neutral, trading with all.'],multi:['Multilateralism',-10,-20,'Work through international institutions.'],intervention:['Interventionism',25,50,'Defend allies and values abroad.'],hegemony:['Hegemonism',40,80,'Be the dominant power.'],pacifism:['Pacifism',-30,-50,'Avoid war entirely.']}},
{n:'Correctional System',s:'a',t:{
a:{q:'What should punishment aim for?',o:[['Reform the offender','=rehab'],['Make victims and community whole','=restorative'],['Deliver what is deserved','>h'],['Replace prisons altogether','=abolition']]},
h:{q:'How severe?',o:[['Severe sentences to deter crime','=deter'],['Proportional punishment','=retrib'],['Execute the worst offenders','=capital']]}},
v:{rehab:['Rehabilitation',-30,-30,'Education and treatment for offenders.'],restorative:['Restorative Justice',-40,-40,'Make victims and community whole.'],deter:['Deterrence',40,60,'Severe sentences to prevent crime.'],retrib:['Retributive Justice',35,50,'Proportional, deserved punishment.'],capital:['Capital Punishment',50,80,'Execute the worst offenders.'],abolition:['Abolitionism',-60,-70,'Replace prisons entirely.']}},
{n:'Nation',s:'a',t:{
a:{q:'What is a nation?',o:[['A people with shared heritage','>h'],['Anyone committed to shared laws','=civic'],['An artificial line; people are global','=cosmop'],['Local regions matter most','=region'],['A bloc of nations united','=supra']]},
h:{q:'How should that shape policy?',o:[['Put the nation first','=nationalism'],['Proud, but open to others','=patriot']]}},
v:{nationalism:['Nationalism',35,45,'Put the nation first.'],patriot:['Patriotism',15,10,"Proud of one's country, open to others."],civic:['Civic Nationalism',5,0,'The nation is shared laws and commitment.'],cosmop:['Cosmopolitanism',-20,-40,'People belong to the whole world.'],region:['Regionalism',0,-10,'Local regions matter most.'],supra:['Supranationalism',-5,15,'Nations united in a larger bloc.']}}
];
// [name, x, y, tags(value ids), description]. x: left(-)/right(+), y: libertarian(-)/authoritarian(+)
const IDEO=[
['Social Democracy',-35,-10,['mixed','welfare','liberal','multi'],'Capitalism tempered by a strong welfare state.'],
['Democratic Socialism',-60,-20,['coop','egalit','liberal','radical'],'Democratic politics aiming at social ownership.'],
['Marxism-Leninism',-85,75,['planned','communal','oneparty','revolution'],'Vanguard-led state socialism.'],
['Anarcho-Communism',-90,-90,['anarchy','communal','commons','abolition'],'Stateless, classless, communal society.'],
['Council Communism',-80,-50,['council','coop','commons','revolution'],"Workers' councils as the basis of rule."],
['Mutualism',-55,-65,['coop','anarchy','individual','freedom'],'Voluntary cooperatives and reciprocal exchange.'],
['Anarcho-Capitalism',95,-95,['anarchy','market','propfirst','freedom'],'Private property and markets without a state.'],
['Libertarianism',80,-70,['market','freedom','individual','propfirst'],'Minimal state, maximal individual liberty.'],
['Classical Liberalism',60,-50,['liberal','market','civil','individual'],'Limited government, free trade, civil rights.'],
['Neoliberalism',65,-15,['market','multi','liberal','opentech'],'Market-oriented reform and global trade.'],
['Social Liberalism',-15,-35,['rights','welfare','civil','pluralism'],'Individual rights plus public support.'],
['Progressivism',-30,-30,['progressive','welfare','rights','radical'],'Active reform for equality and inclusion.'],
['Green Politics',-40,-25,['commons','caution','restorative','multi'],'Ecology, grassroots democracy, nonviolence.'],
['Centrism',0,0,['mixed','reform','regulated','civic'],'Pragmatic middle ground between camps.'],
['Conservatism',45,25,['burkean','tradition','liberal','merit'],'Gradual change, tradition and institutions.'],
['Social Conservatism',35,45,['religious','tradition','paternal','deter'],'Preserve traditional moral and family values.'],
['National Conservatism',45,50,['nationalism','tradition','isolation','merit'],'Nation, tradition and sovereignty first.'],
['Neoconservatism',55,50,['intervention','market','liberal','hegemony'],'Assertive foreign policy and free markets.'],
['Christian Democracy',20,20,['religious','mixed','welfare','commun'],'Faith-informed centrism with a social conscience.'],
['Technocracy',5,50,['techno','techopt','regtech','planned'],'Governance by experts and data.'],
['Transhumanism',-5,-20,['transhum','opentech','individual','progressive'],'Use technology to transcend human limits.'],
['Monarchism',40,50,['monarchy','tradition','restoration','patriot'],'A crown as the center of national continuity.'],
['State Capitalism',20,70,['corporat','oneparty','regulated','nationalism'],'Market activity directed by a strong state.'],
['Authoritarian Nationalism',50,90,['oneparty','nationalism','totalctl','hegemony'],'A powerful state embodying the nation.'],
['Cosmopolitan Liberalism',20,-40,['cosmop','multi','opentech','civil'],'Open borders, open trade, open societies.'],
['Civic Nationalism',10,10,['civic','liberal','regulated','patriot'],'National unity through shared laws, not ancestry.']
];
