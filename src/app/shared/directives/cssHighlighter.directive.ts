import { Directive, ElementRef, OnInit } from "@angular/core";

@Directive({
    selector : '[basicHighlighter]'
})

export class CssHighlighter implements OnInit{
    constructor(
        private _eleRef : ElementRef
    ){}

    ngOnInit(): void {
        // this._eleRef.nativeElement.style.backgroundColor = 'grey',
        // this._eleRef.nativeElement.style.color = 'white',
        // this._eleRef.nativeElement.style.padding = '20px',
        this._eleRef.nativeElement.className = 'alert alert-danger'
    }
}