import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective implements OnInit{

  constructor(
    private _eleRef : ElementRef,
    private _renderer : Renderer2
  ) { }

  ngOnInit(): void {
    
  }

  @HostListener('keyup')
  onSearch(){
    let val : string = (this._renderer.selectRootElement(this._eleRef.nativeElement).value as string).toLowerCase()
    console.log(val)
    this._renderer.selectRootElement(this._eleRef.nativeElement).value = val
  }

}
