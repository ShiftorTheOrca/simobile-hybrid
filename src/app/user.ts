import { Service } from '@angular/core';

// Library buat database & HTTP header API call
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Service()
export class User {
    constructor(private http: HttpClient) { }
    
    login(p_username: string, p_password: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('username', p_username.toString());
        body.set('password', p_password.toString());

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/login_simobile.php", urlEncodedData, { headers });
    }

}
