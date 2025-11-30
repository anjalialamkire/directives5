import { asNativeElements, Directive, ElementRef, HostBinding, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[RendrerCssHigh]'
})
export class RendrerCssHighDirective {
 @Input() defaultColor : String ="hotpink"
  @Input() hoverColor : string = "yellow"

  @HostBinding('style.backgroundColor')
   bgColor = this.defaultColor
  constructor(
    private _eleRef : ElementRef,
    private _rendrer : Renderer2,
  ) { }
      ngOnInit():void{
        // this._rendrer.setStyle (this._eleRef.nativeElement, "background-color","blueviolet")
        // this._rendrer.setStyle (this._eleRef.nativeElement,"color","#fff")
        // this._rendrer.setStyle (this._eleRef.nativeElement, "padding","20px")

        //   this._rendrer.addClass(this._eleRef.nativeElement,"alert")
        //   this._rendrer.addClass(this._eleRef.nativeElement,"alert-danger")

        //   setTimeout(() => {
        //     this._rendrer.removeClass(this._eleRef.nativeElement,"alert")
        //      this._rendrer.removeClass(this._eleRef.nativeElement,"alert-success")
        //   }, 5000);    
            this.bgColor = this.defaultColor
          }
         
     @HostListener('mouseover')
       onMouseover(){
        //  this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","blueviolet")
             this.bgColor = this.hoverColor
       }
          
        @HostListener('mouseout')
       onMouseOut(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","transparent")
    this.bgColor = this.defaultColor
       }
          
      }



