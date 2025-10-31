// If it's a private page and there's no payload, redirect.
export default function (context) {
  const { store, redirect, route } = context;
  const { auth } = store.state;
  // console.debug(``);
  // console.debug(`route.name = "${route.name}"`);
  // console.debug(`auth.publicRoutes = "${auth.publicRoutes}"`);
  // console.debug(`auth.payload = ${JSON.stringify(auth.payload)}`);
  // console.debug(`!auth.publicRoutes.includes(route.name) && !auth.payload = "!${auth.publicRoutes.includes(route.name)} && !${auth.payload}"`);
  console.debug(auth.publicRoutes.includes(route.name));
  console.debug(auth.payload);
  if (!auth.publicRoutes.includes(route.name) && !auth.payload) {
    return redirect('/index');
  }
};
