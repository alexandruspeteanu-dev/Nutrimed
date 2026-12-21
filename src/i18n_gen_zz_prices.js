/* Traduceri pentru prețurile reale pe magazin */
(function(){var P={"≈ {n} kcal · {n} g proteine · {n} g carbohidrați · {n} g lipide":"≈ {n} kcal · {n} g de proteínas · {n} g de carboidratos · {n} g de gorduras","Rețetele sunt orientate spre proteine și carbohidrați din legume, leguminoase și cereale integrale. Valorile nutriționale vin din tabelul Ciqual (ANSES, Franța) și din USDA FoodData Central și sunt orientative.":"As receitas privilegiam proteínas e carboidratos de legumes, leguminosas e cereais integrais. Os valores nutricionais vêm da tabela Ciqual (ANSES, França) e do USDA FoodData Central e são aproximados.","Prețurile sunt reale: Lidl din lista lor zilnică, celelalte magazine din Monitorul Prețurilor (Consiliul Concurenței). Unde un produs lipsește, folosim o estimare.":"Os preços são reais: Lidl pela lista diária, as outras lojas pelo Monitorul Prețurilor (comparador oficial da Romênia). Quando falta um produto, usamos uma estimativa.","Prețuri reale, din Monitorul Prețurilor":"Preços reais, do Monitorul Prețurilor"};
var E={"≈ {n} kcal · {n} g proteine · {n} g carbohidrați · {n} g lipide":"≈ {n} kcal · {n} g protein · {n} g carbs · {n} g fat","Rețetele sunt orientate spre proteine și carbohidrați din legume, leguminoase și cereale integrale. Valorile nutriționale vin din tabelul Ciqual (ANSES, Franța) și din USDA FoodData Central și sunt orientative.":"Recipes favour protein and carbohydrates from vegetables, pulses and whole grains. Nutrition values come from the Ciqual table (ANSES, France) and USDA FoodData Central and are approximate.","Prețurile sunt reale: Lidl din lista lor zilnică, celelalte magazine din Monitorul Prețurilor (Consiliul Concurenței). Unde un produs lipsește, folosim o estimare.":"Prices are real: Lidl from its daily list, other stores from Monitorul Prețurilor (Romania's official price monitor). Where a product is missing, we use an estimate.","Prețuri reale, din Monitorul Prețurilor":"Real prices, from Monitorul Prețurilor"};
if(typeof PT_UI!=="undefined")Object.keys(P).forEach(function(k){PT_UI[k]=P[k];});if(typeof EN_UI!=="undefined")Object.keys(E).forEach(function(k){EN_UI[k]=E[k];});})();
/* Confirmare la deconectare */
(function(){var A={'Sigur vrei să ieși din cont?':['Are you sure you want to sign out?','Tem certeza de que quer sair da conta?'],'Planul tău rămâne salvat în cont. Îl regăsești când te conectezi din nou.':['Your plan stays saved in your account. You will find it when you sign in again.','Seu plano continua salvo na conta. Você o encontra quando entrar de novo.'],'Da, ies din cont':['Yes, sign out','Sim, sair da conta'],'Rămân':['Stay','Ficar']};Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined'&&!EN_UI[k])EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined'&&!PT_UI[k])PT_UI[k]=A[k][1];});})();
/* Parolă: resetare, schimbare */
(function(){var A={
'Alege o parolă nouă':['Choose a new password','Escolha uma nova senha'],
'Schimbă parola':['Change password','Alterar senha'],
'Ai deschis linkul din email, așa că ești deja conectat. Alege acum parola cu care vei intra data viitoare.':['You opened the link from the email, so you are already signed in. Now choose the password you will use next time.','Você abriu o link do e-mail, então já está conectado. Agora escolha a senha que vai usar da próxima vez.'],
'Scrie parola nouă de două ori. Data viitoare intri cu ea.':['Type the new password twice. You will sign in with it next time.','Digite a nova senha duas vezes. Você vai entrar com ela da próxima vez.'],
'Parola nouă (minim 6 caractere)':['New password (at least 6 characters)','Nova senha (mínimo 6 caracteres)'],
'Scrie din nou parola nouă':['Type the new password again','Digite a nova senha de novo'],
'Arată parola':['Show password','Mostrar senha'],'Ascunde parola':['Hide password','Ocultar senha'],
'Salvează parola nouă':['Save new password','Salvar nova senha'],'Mai târziu':['Later','Mais tarde'],'Renunță':['Cancel','Cancelar'],
'Verifică-ți emailul':['Check your email','Verifique seu e-mail'],
'Dacă există un cont pentru adresa de mai jos, ți-am trimis un link cu care alegi o parolă nouă. Linkul e valabil o oră.':['If there is an account for the address below, we sent you a link to choose a new password. The link is valid for one hour.','Se existir uma conta para o endereço abaixo, enviamos um link para você escolher uma nova senha. O link vale por uma hora.'],
'Nu îl găsești? Uită-te și în Spam sau Promoții.':["Can't find it? Also check Spam or Promotions.",'Não encontrou? Veja também em Spam ou Promoções.'],
'Trimite din nou':['Send again','Enviar de novo'],'Ai uitat parola?':['Forgot your password?','Esqueceu a senha?'],
'Scrie emailul contului. Îți trimitem un link cu care alegi o parolă nouă.':["Enter your account email. We'll send you a link to choose a new password.",'Digite o e-mail da conta. Enviaremos um link para você escolher uma nova senha.'],
'Trimite linkul':['Send link','Enviar link'],
'Dacă intri de obicei cu Google, nu ai nevoie de parolă: folosește „Continuă cu Google”.':['If you usually sign in with Google, you don\'t need a password: use “Continue with Google”.','Se você costuma entrar com o Google, não precisa de senha: use “Continuar com o Google”.'],
'Înapoi la conectare':['Back to sign in','Voltar para entrar'],
'Scrie un email corect.':['Enter a valid email.','Digite um e-mail válido.'],
'Poți cere un link nou peste un minut.':['You can ask for a new link in a minute.','Você pode pedir um novo link em um minuto.'],
'Se trimite…':['Sending…','Enviando…'],'Se salvează…':['Saving…','Salvando…'],
'Parola trebuie să aibă cel puțin 6 caractere.':['The password must have at least 6 characters.','A senha precisa ter pelo menos 6 caracteres.'],
'Cele două parole nu sunt la fel.':["The two passwords don't match.",'As duas senhas não são iguais.'],
'Parola a fost schimbată.':['Your password was changed.','Sua senha foi alterada.'],
'Parola nouă trebuie să fie diferită de cea veche.':['The new password must be different from the old one.','A nova senha precisa ser diferente da antiga.'],
'Parola e prea ușor de ghicit. Alege alta.':['That password is too easy to guess. Choose another one.','Essa senha é fácil demais de adivinhar. Escolha outra.'],
'Linkul a expirat. Cere un link nou din „Am uitat parola”.':['The link has expired. Ask for a new one from “Forgot password”.','O link expirou. Peça um novo em “Esqueci a senha”.'],
'Linkul din email a expirat sau a fost deja folosit. Cere unul nou.':['The email link has expired or was already used. Ask for a new one.','O link do e-mail expirou ou já foi usado. Peça um novo.'],
'Conectarea nu a reușit. Încearcă din nou.':["Sign-in didn't work. Try again.",'Não foi possível entrar. Tente de novo.'],
'Parolă':['Password','Senha'],
'Schimbă parola cu care intri cu emailul.':['Change the password you use to sign in with email.','Altere a senha que você usa para entrar com e-mail.'],
'Te conectezi cu Google. Poți seta și o parolă, ca să intri și cu emailul.':['You sign in with Google. You can also set a password to sign in with email.','Você entra com o Google. Também pode definir uma senha para entrar com e-mail.'],
'Setează o parolă':['Set a password','Definir uma senha']
};Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});})();
/* Oferte */
(function(){var A={'ofertă':['offer','oferta'],'până la':['until','até'],'(cu Lidl Plus e și mai ieftin)':['(even cheaper with Lidl Plus)','(ainda mais barato com Lidl Plus)']};Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});})();
(function(){var A={'(cu Kaufland Card e și mai ieftin)':['(even cheaper with Kaufland Card)','(ainda mais barato com Kaufland Card)']};Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});})();
