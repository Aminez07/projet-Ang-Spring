package music.space.inf1013j3.service;

import io.jsonwebtoken.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cglib.core.internal.Function;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.spec.SecretKeySpec;
import java.security.Key;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtUtils {

    @Value("${MusicSpace.jwt.prefix}")
    private String tokenPrefix ;
    @Value("${MusicSpace.jwt.header}")
    private String tokenHeader ;
    @Value("${MusicSpace.jwt.issuer}")
    private String tokenIssuer ;
    @Value("${MusicSpace.jwt.secret}")
    private String secretKeyBase64;
    @Value("${MusicSpace.jwt.expiration-millis}")
    private long jwtExpirationMs;



    //  Générer un token
    public String generateToken(String username) {
        Map<String, Object> claims = new HashMap<>();
        return createToken(claims, username);
    }

    private String createToken(Map<String, Object> claims, String username) {
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(username)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs))
                .signWith(getSignKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    private Key getSignKey() {
        byte[] keyBytes = secretKeyBase64.getBytes(); // pas de Base64
        return new SecretKeySpec(keyBytes, SignatureAlgorithm.HS256.getJcaName());
    }




    //  Vérifier si le token est valide
    public boolean validateToken(String token, UserDetails userDetails) {
        String username = extractUsername(token);
        return username.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }

    public String extractUsername(String token) {
        return exctractClaim(token, Claims::getSubject);
    }

    private <T> T exctractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .setSigningKey(getSignKey())
                .parseClaimsJws(token)
                .getBody();
    }
    private Date extractExpiration(String token) {
        return exctractClaim(token, Claims::getExpiration);
    }
    public boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }
}
