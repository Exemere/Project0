import Image from "next/image";
export const metadata = {
  title: "Home",
  description: "Welcome to Next js",
}; //SEO using metatdata for static metadata
// export async function generateMetadata({params}) {
//   const {id} = params;
//   const resource = await getResourceById({id});
//   const title = resource.title + " | MySite";
//   const seoDescription = "THE BEST COMPANY WEBSITR IN KENYA THAT OFFERS WEB DEVELOPMENT SERVICES";
//   //Dynamic metadata
//   return {
//     title,
//     description: seoDescription,
//     other: {
//       "my-custom-key": "my-custom-value"},
//     alternates: {
//       canonical: `/home/${id}`,
//       languages: {
//         "en-US": "/en-US/home",
//         "de-DE": "/de-DE/home",
//       },
//   }
// };
export default function Home() {
  console.log('what am i doing here')
  return (
   <h1 className="text-3xl">Welcome to Next js</h1>
  );
}
  function getResourceById(arg0: { id: any; }) {
    throw new Error("Function not implemented.");
  }

 