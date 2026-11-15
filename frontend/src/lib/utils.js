import clsx from "clsx";
import { twMerge } from "cn";




export function  cn(...inputs){
    return twMerge(clsx(inputs));
}
