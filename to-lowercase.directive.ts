import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appToLowercase]'
})
export class ToLowercaseDirective implements OnInit {

  constructor(
    private _eleRef :ElementRef,
    private _rendrer :Renderer2
  ) { }

   @HostListener('keyup',['$event'])
      onSearch (eve:Event){
         console.log((eve.target as HTMLInputElement).value)
         let val = (eve.target as HTMLInputElement).value as string 
         (eve.target as HTMLInputElement).value =  val.toLowerCase()
      }
   ngOnInit(): void {
     
    }
   }

