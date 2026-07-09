// import { Card } from "@heroui/react";
// import * as GravityIcons from '@gravity-ui/icons';

// const StatsCard = ({ 
//   iconName, 
//   title, 
//   value, 
//   iconColor = "text-blue-400",
//   className = "" 
// }) => {
  
//   const IconComponent = GravityIcons[iconName];

  

//   return (
//     <Card className={`bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all p-6 group ${className}`}>
//       <div className="flex flex-col h-full">
//         {/* Icon */}
//         <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
//           {IconComponent ? (
//             <IconComponent className={`w-5 h-5 ${iconColor}`} />
//           ) : (
//             <div className="w-5 h-5 bg-zinc-700 rounded" /> // fallback
//           )}
//         </div>

//         {/* Value */}
//         <h3 className="text-4xl font-bold text-white tracking-tighter mb-2">
//           {value}
//         </h3>

//         {/* Title */}
//         <p className="text-zinc-400 text-[15px] font-medium">
//           {title}
//         </p>
//       </div>
//     </Card>
//   );
// };

// export default StatsCard;