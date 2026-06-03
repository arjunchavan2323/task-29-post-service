import { Component, OnInit } from '@angular/core';
import { ipost } from '../../model/post';
import { PostService } from '../../services/post.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
postinfo:Array<ipost>=[]
  constructor(private _postservice :PostService,
    private _snackbar : SnackbarService,
    private _matdailog : MatDialog
  ) { }

  ngOnInit(): void {
    this._postservice.fetchpost()
    .subscribe({
      next:data=> {
        this.postinfo=data
      }
    })
  }


  trackbypost(index :number, post:ipost){
    return post.id

    

    
  }

  onremove(postid:number){
    let config=new MatDialogConfig()
    config.width='400px'
    config.disableClose=true
    config.data=`Are u Sure delete data form data base`
    let matref=this._matdailog.open(GetconfirmComponent, config)
    matref.afterClosed()
    .subscribe((isconform) => {
      if(isconform){
 this._postservice.removedpost(postid)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=> {
        this._snackbar.opensnackbar(err.msg)

      }
    })
      }
    })
   
  }


  oneditpost(post:ipost){
    this._postservice.editemitpatchvalue(post)
    
  }

}
