
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,

} from "@/components/ui"
import { CardsProps } from "@/types/cardsProps";




export default function Cards({
  variant,
  title,
  price,
  description,
  image,
  icon,
  children,
}: CardsProps) {

const imageSrc = image && image.trim() !== "" ? image : "/assets/default-image.webp";


    return(
    
    <Card className={` shadow-none border-0 overflow-hidden transition-all duration-300
     ${variant === "service" ? "hover:scale-105 transition-transform duration-300" : ""}
     ${variant === "products"? " max-w-[18em] py-0  rounded-none hover:scale-105 transition-transform duration-300":""}
     `}>

      {/* products variant */}

          {variant === "products" && (
            <div className="flex flex-col gap-2 h-[22em] ">
            
              
              <img
              loading="lazy"
                src={imageSrc}
                width={300}
                height={300}
                alt={title ?? "user image"}
                
                className=" object-cover max-h-48 w-full"
              />
            
          <div className="px-4 py-2">
               <div className="flex gap-1 text-yellow-500">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              {title && <CardTitle className="text-md text-black ">{title}</CardTitle> }
              {price && <p>${price}</p>}
              </div>
            </div>

          )}
      {/* service variant */}
        
                {variant === "service" && ( 
            <div className="flex flex-col gap-2  ">
            {icon && <div className="text-primary object-cover flex justify-center mx-auto ">{icon}</div>}
            {title && <CardTitle className="text-xl dark:text-white text-black">{title}</CardTitle>}
            {description && <CardDescription className="text-gray-400 ">{description}</CardDescription>}

          </div>
        )}
      {children && <CardContent>{children}</CardContent>}
        </Card>
    );
}
