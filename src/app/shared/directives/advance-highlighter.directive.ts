import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAdvanceHighlighter]'
})
export class AdvanceHighlighterDirective implements OnInit{
  @Input() defaultColor : string = 'black'
  @Input() HoverColor : string = 'yellow'

  constructor(
    private _eleRef : ElementRef,
    private _renderer : Renderer2
  ) { }

  ngOnInit(): void {
    this._renderer.setStyle(this._eleRef.nativeElement, 'backgroundColor', this.defaultColor),
    this._renderer.setStyle(this._eleRef.nativeElement, 'color', 'orange'),
    this._renderer.setStyle(this._eleRef.nativeElement, 'padding', '20px')
  }

  @HostListener('mouseover')
  onHover(){
    this._renderer.setStyle(this._eleRef.nativeElement, 'backgroundColor', this.HoverColor),
    this._renderer.setStyle(this._eleRef.nativeElement, 'color', 'black')
  }

  @HostListener('mouseout')
  onOut(){
    this._renderer.setStyle(this._eleRef.nativeElement, 'backgroundColor', this.defaultColor),
    this._renderer.setStyle(this._eleRef.nativeElement, 'color', 'orange')
  }

  
}
